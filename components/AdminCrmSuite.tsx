'use client';

import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  Phone,
  MessageCircle,
  Download,
  Upload,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Handshake,
  Users,
  Layers,
  X,
  Printer,
  Sparkles,
} from 'lucide-react';
import { CrmInventoryItem, Inquiry, Property, SiteSettings, AreaUnit } from '@/lib/types';
import { CITI_PHASES, CITI_BLOCKS, AREA_UNITS } from '@/lib/constants';
import { adminSaveCrmItem, adminDeleteCrmItem, adminUpdateInquiry, submitInquiry } from '@/lib/db';
import { formatPKRPrice, buildWhatsAppHref } from '@/lib/utils';
import { downloadInquiryInvoice } from '@/lib/invoice-generator';

export type CrmSubTab = 'crm-dashboard' | 'crm-inventory' | 'crm-leads' | 'crm-deals';

interface AdminCrmSuiteProps {
  activeSubTab: CrmSubTab;
  onSelectSubTab: (tab: CrmSubTab) => void;
  properties: Property[];
  inquiries: Inquiry[];
  inventory: CrmInventoryItem[];
  settings: SiteSettings | null;
  onRefreshData: () => Promise<void>;
  onShowToast: (message: string, type?: 'success' | 'error') => void;
  onPublishPlotToWebsite: (plot: CrmInventoryItem) => void;
  onDeleteConfirm: (opts: { title: string; description: string; onConfirm: () => void }) => void;
}

const INVENTORY_STATUSES = ['Available', 'Token / Hold', 'Sold', 'Rented'] as const;
const CRM_STAGES = ['New', 'Contacted', 'Site Visit', 'Negotiation', 'Closed Won', 'Lost'] as const;

export default function AdminCrmSuite({
  activeSubTab,
  onSelectSubTab,
  properties,
  inquiries,
  inventory,
  settings,
  onRefreshData,
  onShowToast,
  onPublishPlotToWebsite,
  onDeleteConfirm,
}: AdminCrmSuiteProps) {
  const [invSearch, setInvSearch] = useState('');
  const [invBlockFilter, setInvBlockFilter] = useState('All');
  const [invStatusFilter, setInvStatusFilter] = useState('All');

  // Inline Quick Add Row
  const [quickPlotNo, setQuickPlotNo] = useState('');
  const [quickBlock, setQuickBlock] = useState<string>('Glow Park Block');
  const [quickPhase, setQuickPhase] = useState<string>(CITI_PHASES[0]);
  const [quickSize, setQuickSize] = useState('5');
  const [quickUnit, setQuickUnit] = useState<AreaUnit>('Marla');
  const [quickPrice, setQuickPrice] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickAdding, setQuickAdding] = useState(false);

  // Plot Modal
  const [plotModalOpen, setPlotModalOpen] = useState(false);
  const [editingPlot, setEditingPlot] = useState<Partial<CrmInventoryItem> | null>(null);
  const [savingPlot, setSavingPlot] = useState(false);

  // Bulk Import Modal
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [bulkImporting, setBulkImporting] = useState(false);

  // Leads State
  const [leadSearch, setLeadSearch] = useState('');
  const [leadStageFilter, setLeadStageFilter] = useState('All');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [addLeadOpen, setAddLeadOpen] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '',
    phone: '',
    preferred_block: 'Glow Park Block',
    preferred_size: '5 Marla',
    budget: '',
    follow_up_date: new Date().toISOString().slice(0, 10),
    crm_notes: '',
  });
  const [matchedLeadId, setMatchedLeadId] = useState<string | null>(null);

  const todayStr = new Date().toISOString().slice(0, 10);

  const metrics = useMemo(() => {
    const availablePlots = inventory.filter((i) => i.status === 'Available').length;
    const tokenPlots = inventory.filter((i) => i.status === 'Token / Hold').length;
    const soldPlots = inventory.filter((i) => i.status === 'Sold').length;
    const dueFollowUps = inquiries.filter(
      (i) => i.follow_up_date && i.follow_up_date <= todayStr && !['Closed Won', 'Lost'].includes(i.crm_stage || '')
    ).length;
    return {
      totalPlots: inventory.length,
      availablePlots,
      tokenPlots,
      soldPlots,
      websiteListings: properties.length,
      totalLeads: inquiries.length,
      dueFollowUps,
      closedWon: inquiries.filter((i) => i.crm_stage === 'Closed Won').length,
    };
  }, [inventory, properties, inquiries, todayStr]);

  const blockCounts = useMemo(() => {
    const map = new Map<string, { total: number; available: number }>();
    inventory.forEach((item) => {
      const b = item.block || 'Other';
      const cur = map.get(b) || { total: 0, available: 0 };
      cur.total += 1;
      if (item.status === 'Available') cur.available += 1;
      map.set(b, cur);
    });
    return Array.from(map.entries()).sort((a, b) => b[1].total - a[1].total);
  }, [inventory]);

  const filteredInventory = useMemo(() => {
    const q = invSearch.toLowerCase().trim();
    return inventory.filter((item) => {
      if (invBlockFilter !== 'All' && item.block !== invBlockFilter) return false;
      if (invStatusFilter !== 'All' && item.status !== invStatusFilter) return false;
      if (!q) return true;
      return `${item.plot_number} ${item.block} ${item.society_phase} ${item.owner_name || ''} ${item.owner_phone || ''} ${item.notes || ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [inventory, invSearch, invBlockFilter, invStatusFilter]);

  const filteredLeads = useMemo(() => {
    const q = leadSearch.toLowerCase().trim();
    return inquiries.filter((inq) => {
      const st = inq.crm_stage || inq.status || 'New';
      if (leadStageFilter !== 'All' && st !== leadStageFilter) return false;
      if (!q) return true;
      return `${inq.name} ${inq.phone} ${inq.preferred_block || ''} ${inq.preferred_size || ''} ${inq.message || ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [inquiries, leadSearch, leadStageFilter]);

  const handleQuickAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPlotNo = quickPlotNo.trim().replace(/^#+/, '');
    if (!cleanPlotNo) return onShowToast('Enter plot number', 'error');
    setQuickAdding(true);
    try {
      await adminSaveCrmItem({
        plot_number: cleanPlotNo,
        block: quickBlock,
        society_phase: quickPhase,
        size_value: Number(quickSize) || 5,
        size_unit: quickUnit,
        demand_price: Number(quickPrice) || 0,
        owner_phone: quickPhone.trim(),
        status: 'Available',
      });
      setQuickPlotNo('');
      setQuickPrice('');
      setQuickPhone('');
      onShowToast('Plot added to CRM inventory');
      await onRefreshData();
    } catch (err: any) {
      onShowToast(err.message || 'Failed to add plot', 'error');
    } finally {
      setQuickAdding(false);
    }
  };

  const handleSavePlotModal = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPlotNo = editingPlot?.plot_number?.trim().replace(/^#+/, '') || '';
    if (!cleanPlotNo) return onShowToast('Plot number required', 'error');
    setSavingPlot(true);
    try {
      await adminSaveCrmItem({ ...editingPlot, plot_number: cleanPlotNo });
      setPlotModalOpen(false);
      onShowToast('CRM Plot saved');
      await onRefreshData();
    } catch (err: any) {
      onShowToast(err.message || 'Failed saving plot', 'error');
    } finally {
      setSavingPlot(false);
    }
  };

  const handleBulkImport = async () => {
    const lines = bulkText.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) return;
    setBulkImporting(true);
    try {
      let count = 0;
      for (const line of lines) {
        const parts = line.split(/[\t,|]/).map((s) => s.trim());
        const cleanPlotNo = (parts[0] || '').replace(/^#+/, '');
        if (!cleanPlotNo) continue;
        await adminSaveCrmItem({
          plot_number: cleanPlotNo,
          block: parts[1] || 'Glow Park Block',
          society_phase: parts[2] || CITI_PHASES[0],
          size_value: Number(parts[3]) || 5,
          size_unit: (parts[4] as AreaUnit) || 'Marla',
          demand_price: Number(parts[5]) || 0,
          owner_phone: parts[6] || '',
          status: 'Available',
        });
        count += 1;
      }
      setBulkOpen(false);
      setBulkText('');
      onShowToast(`Imported ${count} plot(s) into CRM`);
      await onRefreshData();
    } catch (err: any) {
      onShowToast(err.message || 'Import error', 'error');
    } finally {
      setBulkImporting(false);
    }
  };

  const handleExportCrmCsv = () => {
    const headers = ['Plot No', 'Block', 'Phase', 'Category', 'Size', 'Unit', 'Demand PKR', 'Rate/Marla', 'Owner Name', 'Owner Phone', 'Status', 'Notes'];
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = filteredInventory.map((r) =>
      [r.plot_number, r.block, r.society_phase, r.category, r.size_value, r.size_unit, r.demand_price, r.rate_per_marla, r.owner_name, r.owner_phone, r.status, r.notes].map(esc).join(',')
    );
    const blob = new Blob([[headers.map(esc).join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `property-bank-crm-plots-${todayStr}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleAddLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLead.name.trim() || !newLead.phone.trim()) return onShowToast('Name and phone required', 'error');
    try {
      await submitInquiry({
        name: newLead.name.trim(),
        phone: newLead.phone.trim(),
        type: 'Direct Inquiry',
        preferred_block: newLead.preferred_block,
        preferred_size: newLead.preferred_size,
        budget: newLead.budget,
        follow_up_date: newLead.follow_up_date,
        crm_notes: newLead.crm_notes,
        message: `Manual CRM Lead: ${newLead.preferred_size} in ${newLead.preferred_block}`,
      });
      setAddLeadOpen(false);
      onShowToast('Lead added to pipeline');
      await onRefreshData();
    } catch (err: any) {
      onShowToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-tab switcher */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'crm-dashboard', label: 'CRM Dashboard', icon: Layers },
          { id: 'crm-inventory', label: `Plot Inventory (${inventory.length})`, icon: FileSpreadsheet },
          { id: 'crm-leads', label: `Leads Pipeline (${inquiries.length})`, icon: Users },
          { id: 'crm-deals', label: `Due Follow-Ups (${metrics.dueFollowUps})`, icon: Handshake },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectSubTab(t.id as CrmSubTab)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeSubTab === t.id
                  ? 'bg-brassGold-500 text-slate-950 font-extrabold'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. CRM DASHBOARD */}
      {activeSubTab === 'crm-dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="text-[11px] font-bold text-slate-400 uppercase">Total CRM Plots</div>
              <div className="text-2xl font-black text-white mt-1">{metrics.totalPlots}</div>
              <div className="text-[11px] text-emerald-400 font-semibold mt-0.5">{metrics.availablePlots} Available</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="text-[11px] font-bold text-slate-400 uppercase">Token / Sold</div>
              <div className="text-2xl font-black text-brassGold-400 mt-1">{metrics.tokenPlots} / {metrics.soldPlots}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Live inventory status</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="text-[11px] font-bold text-slate-400 uppercase">Due Follow-Ups</div>
              <div className="text-2xl font-black text-amber-400 mt-1">{metrics.dueFollowUps}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Action needed today</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="text-[11px] font-bold text-slate-400 uppercase">Closed Won</div>
              <div className="text-2xl font-black text-emerald-400 mt-1">{metrics.closedWon}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Completed deals</div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-white">Block-Wise Plot Inventory Breakdown</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {blockCounts.map(([blk, stats]) => (
                <div key={blk} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-bold text-white truncate">{blk}</div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {stats.available} Avail / {stats.total} Total
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. EXCEL-STYLE PLOT INVENTORY */}
      {activeSubTab === 'crm-inventory' && (
        <div className="space-y-4">
          {/* Quick Inline Add Row */}
          <form onSubmit={handleQuickAdd} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-brassGold-300 uppercase">Quick Inline Plot Add</span>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setBulkOpen(true)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-bold text-white">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Bulk Paste</span>
                </button>
                <button type="button" onClick={handleExportCrmCsv} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-bold text-emerald-300">
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingPlot({
                      plot_number: '',
                      block: 'Glow Park Block',
                      society_phase: CITI_PHASES[0],
                      category: 'Residential Plot',
                      size_value: 5,
                      size_unit: 'Marla',
                      demand_price: 0,
                      status: 'Available',
                    });
                    setPlotModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brassGold-500 text-slate-950 text-xs font-extrabold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Full Plot Modal</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
              <input type="text" placeholder="Plot # *" value={quickPlotNo} onChange={(e) => setQuickPlotNo(e.target.value)} className="rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-2 text-xs text-white" />
              <select value={quickBlock} onChange={(e) => setQuickBlock(e.target.value)} className="rounded-lg bg-slate-950 border border-slate-700 px-2 py-2 text-xs text-white">
                {CITI_BLOCKS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <select value={quickPhase} onChange={(e) => setQuickPhase(e.target.value)} className="rounded-lg bg-slate-950 border border-slate-700 px-2 py-2 text-xs text-white">
                {CITI_PHASES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <div className="flex gap-1">
                <input type="number" step={0.5} value={quickSize} onChange={(e) => setQuickSize(e.target.value)} className="w-16 rounded-lg bg-slate-950 border border-slate-700 px-2 py-2 text-xs text-white" />
                <select value={quickUnit} onChange={(e) => setQuickUnit(e.target.value as AreaUnit)} className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-1.5 py-2 text-xs text-white">
                  {AREA_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <input type="number" placeholder="Demand PKR" value={quickPrice} onChange={(e) => setQuickPrice(e.target.value)} className="rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-2 text-xs text-white" />
              <input type="tel" placeholder="Owner Phone" value={quickPhone} onChange={(e) => setQuickPhone(e.target.value)} className="rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-2 text-xs text-white" />
              <button type="submit" disabled={quickAdding} className="rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2">
                {quickAdding ? 'Adding...' : '+ Add Row'}
              </button>
            </div>
          </form>

          {/* Search & Filters */}
          <div className="flex flex-wrap gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" value={invSearch} onChange={(e) => setInvSearch(e.target.value)} placeholder="Search plot #, block, owner, phone..." className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white" />
            </div>
            <select value={invBlockFilter} onChange={(e) => setInvBlockFilter(e.target.value)} className="rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-white">
              <option value="All">All Blocks</option>
              {CITI_BLOCKS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <select value={invStatusFilter} onChange={(e) => setInvStatusFilter(e.target.value)} className="rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-white">
              <option value="All">All Statuses</option>
              {INVENTORY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Inventory Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                  <th className="p-3">Plot #</th>
                  <th className="p-3">Block / Phase</th>
                  <th className="p-3">Size</th>
                  <th className="p-3">Demand PKR</th>
                  <th className="p-3">Owner</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredInventory.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/40">
                    <td className="p-3 font-extrabold text-white">#{item.plot_number.replace(/^#+/, '')}</td>
                    <td className="p-3">
                      <div className="font-bold text-brassGold-300">{item.block}</div>
                      <div className="text-[11px] text-slate-400">{item.society_phase}</div>
                    </td>
                    <td className="p-3 font-semibold">{item.size_value} {item.size_unit}</td>
                    <td className="p-3 font-bold text-emerald-300">
                      PKR {formatPKRPrice(item.demand_price)}
                      {item.rate_per_marla ? <div className="text-[10px] text-slate-400">@{formatPKRPrice(item.rate_per_marla)}/M</div> : null}
                    </td>
                    <td className="p-3 text-slate-300">
                      <div>{item.owner_name || '—'}</div>
                      <div className="text-[11px] text-slate-400">{item.owner_phone}</div>
                    </td>
                    <td className="p-3">
                      <select
                        value={item.status}
                        onChange={async (e) => {
                          try {
                            await adminSaveCrmItem({ ...item, status: e.target.value as any });
                            onShowToast('Status updated');
                            await onRefreshData();
                          } catch (err: any) {
                            onShowToast(err.message || 'Failed updating status', 'error');
                          }
                        }}
                        className="rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 text-[11px] font-bold text-white"
                      >
                        {INVENTORY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="p-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onPublishPlotToWebsite(item)}
                          title="Publish to Website"
                          className="p-1.5 rounded-lg bg-brassGold-500/20 text-brassGold-300 hover:bg-brassGold-500 hover:text-slate-950"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingPlot(item);
                            setPlotModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onDeleteConfirm({
                              title: 'Delete CRM Plot?',
                              description: `Permanently delete Plot #${item.plot_number} (${item.block}) from CRM database?`,
                              onConfirm: async () => {
                                await adminDeleteCrmItem(item.id);
                                onShowToast('Plot deleted from CRM');
                                onRefreshData();
                              },
                            })
                          }
                          className="p-1.5 rounded-lg bg-red-950/60 text-red-400 hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3 & 4. LEADS PIPELINE & DUE FOLLOW-UPS */}
      {(activeSubTab === 'crm-leads' || activeSubTab === 'crm-deals') && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2 flex-1">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" value={leadSearch} onChange={(e) => setLeadSearch(e.target.value)} placeholder="Search leads by name, phone, block..." className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white" />
              </div>
              <select value={leadStageFilter} onChange={(e) => setLeadStageFilter(e.target.value)} className="rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-white">
                <option value="All">All Stages</option>
                {CRM_STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button type="button" onClick={() => setAddLeadOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brassGold-500 text-slate-950 text-xs font-extrabold">
              <Plus className="w-3.5 h-3.5" />
              <span>Add Lead</span>
            </button>
          </div>

          <div className="space-y-3">
            {filteredLeads
              .filter((l) =>
                activeSubTab !== 'crm-deals'
                  ? true
                  : Boolean(l.follow_up_date && l.follow_up_date <= todayStr && !['Closed Won', 'Lost'].includes(l.crm_stage || ''))
              )
              .map((lead) => {
                const matchingPlots =
                  matchedLeadId === lead.id
                    ? inventory.filter((inv) => inv.status === 'Available' && (!lead.preferred_block || inv.block.toLowerCase().includes(lead.preferred_block.toLowerCase()))).slice(0, 5)
                    : [];

                return (
                  <div key={lead.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="font-extrabold text-sm text-white">{lead.name}</div>
                        <div className="text-xs text-brassGold-300 font-bold">{lead.phone}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {lead.preferred_size && `${lead.preferred_size} • `}
                          {lead.preferred_block && `${lead.preferred_block} • `}
                          {lead.budget && `Budget: ${lead.budget}`}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={lead.crm_stage || 'New'}
                          onChange={async (e) => {
                            try {
                              await adminUpdateInquiry(lead.id, { crm_stage: e.target.value });
                              onShowToast('CRM stage updated');
                              await onRefreshData();
                            } catch (err: any) {
                              onShowToast(err.message || 'Failed updating stage', 'error');
                            }
                          }}
                          className="rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-xs font-bold text-white"
                        >
                          {CRM_STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <input
                          type="date"
                          value={lead.follow_up_date || ''}
                          onChange={async (e) => {
                            try {
                              await adminUpdateInquiry(lead.id, { follow_up_date: e.target.value });
                              onShowToast('Follow-up date updated');
                              await onRefreshData();
                            } catch (err: any) {
                              onShowToast(err.message || 'Failed updating date', 'error');
                            }
                          }}
                          className="rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 text-xs text-white"
                        />
                        <button
                          type="button"
                          onClick={() => downloadInquiryInvoice(lead, settings)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-bold"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Slip</span>
                        </button>
                      </div>
                    </div>

                    {lead.message && <p className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl">{lead.message}</p>}

                    {/* Notes & Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-2">
                        <a href={`tel:${lead.phone}`} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs font-bold text-white">
                          <Phone className="w-3 h-3" /> Call
                        </a>
                        <a href={buildWhatsAppHref(`Assalam-o-Alaikum ${lead.name}, regarding your Citi Housing inquiry with Property Bank...`, lead.phone)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-xs font-bold text-white">
                          <MessageCircle className="w-3 h-3" /> WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => setMatchedLeadId(matchedLeadId === lead.id ? null : lead.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brassGold-500/20 text-brassGold-300 text-xs font-bold"
                        >
                          <CheckCircle2 className="w-3 h-3" /> Match Plots
                        </button>
                      </div>

                      {editingNoteId === lead.id ? (
                        <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                          <input type="text" value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1 text-xs text-white" placeholder="Add CRM note..." />
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                await adminUpdateInquiry(lead.id, { crm_notes: noteDraft });
                                setEditingNoteId(null);
                                onShowToast('Note saved');
                                await onRefreshData();
                              } catch (err: any) {
                                onShowToast(err.message || 'Failed saving note', 'error');
                              }
                            }}
                            className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoteId(lead.id);
                            setNoteDraft(lead.crm_notes || '');
                          }}
                          className="text-xs text-slate-400 hover:text-white"
                        >
                          {lead.crm_notes ? `Note: ${lead.crm_notes}` : '+ Add Note'}
                        </button>
                      )}
                    </div>

                    {matchedLeadId === lead.id && (
                      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
                        <div className="font-bold text-brassGold-300">Matching Available CRM Plots:</div>
                        {matchingPlots.length === 0 ? (
                          <div className="text-slate-400">No direct match found for {lead.preferred_block || 'this request'}.</div>
                        ) : (
                          matchingPlots.map((mp) => (
                            <div key={mp.id} className="flex justify-between text-slate-200">
                              <span>Plot #{mp.plot_number} ({mp.block}, {mp.size_value} {mp.size_unit})</span>
                              <span className="font-bold text-emerald-400">PKR {formatPKRPrice(mp.demand_price)}</span>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Plot Modal */}
      {plotModalOpen && editingPlot && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSavePlotModal} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-3 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-white">CRM Plot Inventory Item</h3>
              <button type="button" onClick={() => setPlotModalOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <input type="text" required placeholder="Plot Number *" value={editingPlot.plot_number || ''} onChange={(e) => setEditingPlot({ ...editingPlot, plot_number: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              <select value={editingPlot.block || ''} onChange={(e) => setEditingPlot({ ...editingPlot, block: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white">
                {CITI_BLOCKS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <select value={editingPlot.society_phase || ''} onChange={(e) => setEditingPlot({ ...editingPlot, society_phase: e.target.value })} className="col-span-2 rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white">
                {CITI_PHASES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <select value={editingPlot.category || 'Residential Plot'} onChange={(e) => setEditingPlot({ ...editingPlot, category: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white">
                <option value="Residential Plot">Residential Plot</option>
                <option value="House / Villa">House / Villa</option>
                <option value="Commercial Plot / Shop">Commercial Plot / Shop</option>
                <option value="File / Affidavit">File / Affidavit</option>
                <option value="Rental">Rental</option>
              </select>
              <select value={editingPlot.status || 'Available'} onChange={(e) => setEditingPlot({ ...editingPlot, status: e.target.value as any })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white">
                {INVENTORY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <input type="number" step={0.5} placeholder="Size" value={editingPlot.size_value || 5} onChange={(e) => setEditingPlot({ ...editingPlot, size_value: Number(e.target.value) })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              <select value={editingPlot.size_unit || 'Marla'} onChange={(e) => setEditingPlot({ ...editingPlot, size_unit: e.target.value as AreaUnit })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white">
                {AREA_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
              <input type="number" placeholder="Demand Price PKR" value={editingPlot.demand_price || ''} onChange={(e) => setEditingPlot({ ...editingPlot, demand_price: Number(e.target.value) })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              <input type="text" placeholder="Road Width (e.g. 40 ft)" value={editingPlot.road_width || ''} onChange={(e) => setEditingPlot({ ...editingPlot, road_width: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              <select value={editingPlot.deal_type || 'Direct Owner'} onChange={(e) => setEditingPlot({ ...editingPlot, deal_type: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white">
                <option value="Direct Owner">Direct Owner</option>
                <option value="Dealer / Mandate">Dealer / Mandate</option>
                <option value="Company File">Company File</option>
              </select>
              <input type="text" placeholder="Features (e.g. Corner, Park Facing)" value={editingPlot.plot_features || ''} onChange={(e) => setEditingPlot({ ...editingPlot, plot_features: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              <input type="text" placeholder="Owner Name" value={editingPlot.owner_name || ''} onChange={(e) => setEditingPlot({ ...editingPlot, owner_name: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              <input type="tel" placeholder="Owner Phone" value={editingPlot.owner_phone || ''} onChange={(e) => setEditingPlot({ ...editingPlot, owner_phone: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              <textarea rows={2} placeholder="Private CRM Notes" value={editingPlot.notes || ''} onChange={(e) => setEditingPlot({ ...editingPlot, notes: e.target.value })} className="col-span-2 rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
            </div>
            <button type="submit" disabled={savingPlot} className="w-full py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold text-xs">
              {savingPlot ? 'Saving...' : 'Save CRM Plot'}
            </button>
          </form>
        </div>
      )}

      {/* Bulk Paste Modal */}
      {bulkOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm text-white">Bulk Import Plots (CSV / Tab)</h3>
              <button type="button" onClick={() => setBulkOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <p className="text-[11px] text-slate-400">
              Format per line: PlotNo, Block, Phase, Size, Unit, DemandPKR, OwnerPhone
            </p>
            <textarea rows={6} value={bulkText} onChange={(e) => setBulkText(e.target.value)} placeholder="142, Glow Park Block, Samundri Road (Phase 2), 5, Marla, 4850000, 03001234567" className="w-full rounded-xl bg-slate-950 border border-slate-700 p-3 text-xs text-white font-mono" />
            <button type="button" disabled={bulkImporting} onClick={handleBulkImport} className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs">
              {bulkImporting ? 'Importing...' : 'Import Plots'}
            </button>
          </div>
        </div>
      )}

      {/* Add Lead Modal */}
      {addLeadOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleAddLeadSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm text-white">Add Client Lead</h3>
              <button type="button" onClick={() => setAddLeadOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <input type="text" required placeholder="Client Name *" value={newLead.name} onChange={(e) => setNewLead({ ...newLead, name: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white" />
            <input type="tel" required placeholder="Phone / WhatsApp *" value={newLead.phone} onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white" />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" placeholder="Preferred Block" value={newLead.preferred_block} onChange={(e) => setNewLead({ ...newLead, preferred_block: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white" />
              <input type="text" placeholder="Size (e.g. 5 Marla)" value={newLead.preferred_size} onChange={(e) => setNewLead({ ...newLead, preferred_size: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input type="text" placeholder="Budget" value={newLead.budget} onChange={(e) => setNewLead({ ...newLead, budget: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white" />
              <input type="date" value={newLead.follow_up_date} onChange={(e) => setNewLead({ ...newLead, follow_up_date: e.target.value })} className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white" />
            </div>
            <textarea rows={2} placeholder="Notes" value={newLead.crm_notes} onChange={(e) => setNewLead({ ...newLead, crm_notes: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white" />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold text-xs">
              Save Lead
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
