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
  FileSpreadsheet,
  Handshake,
  Users,
  Layers,
  X,
  Printer,
  ArrowUpRight,
  ExternalLink,
  Filter,
  Calendar,
} from 'lucide-react';
import { CrmInventoryItem, Inquiry, Property, SiteSettings, AreaUnit } from '@/lib/types';
import { CITI_PHASES, CITI_BLOCKS, AREA_UNITS, BUSINESS_IDENTITY } from '@/lib/constants';
import {
  adminSaveCrmItem,
  adminDeleteCrmItem,
  adminBulkInsertCrmInventory,
  adminUpdateInquiry,
  submitInquiry,
} from '@/lib/db';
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
  onEditWebsiteProperty: (prop: Property) => void;
  onDeleteConfirm: (opts: { title: string; description: string; onConfirm: () => Promise<void> | void }) => void;
}

const INVENTORY_STATUSES = ['Available', 'Token / Hold', 'Sold', 'Rented'] as const;
const CRM_STAGES = ['New', 'Contacted', 'Site Visit', 'Negotiation', 'Closed Won', 'Lost'] as const;
const PLOT_CATEGORIES = [
  'Residential Plot',
  'House / Villa',
  'Commercial Plot / Shop',
  'File / Affidavit',
  'Rental',
] as const;

function getLocalToday(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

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
  onEditWebsiteProperty,
  onDeleteConfirm,
}: AdminCrmSuiteProps) {
  const [inventoryViewMode, setInventoryViewMode] = useState<'sheet' | 'website'>('sheet');
  const [invSearch, setInvSearch] = useState('');
  const [invBlockFilter, setInvBlockFilter] = useState('All');
  const [invPhaseFilter, setInvPhaseFilter] = useState('All');
  const [invStatusFilter, setInvStatusFilter] = useState('All');
  const [invSizeFilter, setInvSizeFilter] = useState('All');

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
  const [savingLead, setSavingLead] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '',
    phone: '',
    preferred_block: 'Glow Park Block',
    preferred_size: '5 Marla',
    budget: '',
    follow_up_date: getLocalToday(),
    crm_notes: '',
  });
  const [matchedLeadId, setMatchedLeadId] = useState<string | null>(null);

  const todayStr = getLocalToday();

  const availableBlocks = useMemo(() => {
    const set = new Set<string>(CITI_BLOCKS);
    inventory.forEach((item) => {
      if (item.block) set.add(item.block);
    });
    return Array.from(set);
  }, [inventory]);

  const metrics = useMemo(() => {
    const availablePlots = inventory.filter((i) => i.status === 'Available').length;
    const tokenPlots = inventory.filter((i) => i.status === 'Token / Hold').length;
    const soldPlots = inventory.filter((i) => i.status === 'Sold').length;
    const newLeads = inquiries.filter((i) => (i.crm_stage || i.status) === 'New').length;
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
      newLeads,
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
      if (invBlockFilter !== 'All' && item.block.toLowerCase() !== invBlockFilter.toLowerCase()) return false;
      if (invPhaseFilter !== 'All' && !item.society_phase.toLowerCase().includes(invPhaseFilter.toLowerCase())) return false;
      if (invStatusFilter !== 'All' && item.status !== invStatusFilter) return false;
      const sizeStr = `${item.size_value} ${item.size_unit}`;
      if (invSizeFilter !== 'All' && sizeStr.toLowerCase() !== invSizeFilter.toLowerCase()) return false;
      if (!q) return true;

      const searchable = [
        item.plot_number,
        item.block,
        `${item.block} ${item.plot_number}`,
        `${item.plot_number} ${item.block}`,
        item.society_phase,
        item.category,
        sizeStr,
        item.road_width || '',
        item.plot_features || '',
        item.owner_name || '',
        item.owner_phone || '',
        item.notes || '',
        String(item.demand_price || ''),
      ]
        .join(' ')
        .toLowerCase();

      return q.split(/\s+/).every((token) => searchable.includes(token));
    });
  }, [inventory, invSearch, invBlockFilter, invPhaseFilter, invStatusFilter, invSizeFilter]);

  const filteredWebsiteProperties = useMemo(() => {
    const q = invSearch.toLowerCase().trim();
    return properties.filter((p) => {
      if (invBlockFilter !== 'All') {
        const blockTerm = invBlockFilter.toLowerCase().replace(' block', '').trim();
        const text = `${p.title} ${p.location} ${p.block_name || ''}`.toLowerCase();
        if (!text.includes(invBlockFilter.toLowerCase()) && !text.includes(`${blockTerm} block`)) {
          return false;
        }
      }
      if (!q) return true;
      const searchable = [
        p.title,
        p.type,
        p.city,
        p.location,
        p.block_name || '',
        p.society_phase || '',
        `${p.area_size} ${p.area_unit}`,
        p.description || '',
        String(p.price || ''),
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((token) => searchable.includes(token));
    });
  }, [properties, invSearch, invBlockFilter]);

  const filteredLeads = useMemo(() => {
    const q = leadSearch.toLowerCase().trim();
    return inquiries.filter((inq) => {
      const st = inq.crm_stage || inq.status || 'New';
      if (leadStageFilter !== 'All' && st !== leadStageFilter) return false;
      if (!q) return true;
      const hay = [
        inq.name,
        inq.phone,
        inq.email || '',
        inq.property_title || '',
        inq.message || '',
        inq.preferred_block || '',
        inq.preferred_size || '',
        inq.budget || '',
        inq.crm_notes || '',
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((token) => hay.includes(token));
    });
  }, [inquiries, leadSearch, leadStageFilter]);

  const followUpLeads = useMemo(() => {
    return inquiries
      .filter((i) => Boolean(i.follow_up_date) && !['Closed Won', 'Lost'].includes(i.crm_stage || ''))
      .sort((a, b) => (a.follow_up_date || '').localeCompare(b.follow_up_date || ''));
  }, [inquiries]);

  const tokenAndSoldPlots = useMemo(() => {
    return inventory.filter((i) => i.status === 'Token / Hold' || i.status === 'Sold');
  }, [inventory]);

  const getMatchingPlotsForLead = (lead: Inquiry): CrmInventoryItem[] => {
    const tokens = [lead.preferred_block || '', lead.preferred_size || '', lead.message || ''].join(' ').toLowerCase();
    return inventory
      .filter((plot) => plot.status === 'Available')
      .filter((plot) => {
        if (!lead.preferred_block && !lead.preferred_size) return true;
        const blockMatch =
          !lead.preferred_block ||
          plot.block.toLowerCase().includes(lead.preferred_block.toLowerCase()) ||
          tokens.includes(plot.block.toLowerCase());
        const sizeStr = `${plot.size_value} ${plot.size_unit}`.toLowerCase();
        const sizeMatch =
          !lead.preferred_size ||
          sizeStr.includes(lead.preferred_size.toLowerCase()) ||
          lead.preferred_size.toLowerCase().includes(String(plot.size_value));
        return blockMatch && sizeMatch;
      })
      .slice(0, 5);
  };

  const handleOpenNewPlotModal = () => {
    setEditingPlot({
      plot_number: '',
      block: 'Glow Park Block',
      society_phase: CITI_PHASES[0],
      category: 'Residential Plot',
      size_value: 5,
      size_unit: 'Marla',
      road_width: '40 ft',
      plot_features: '',
      demand_price: 0,
      owner_name: '',
      owner_phone: '',
      deal_type: 'Direct Owner',
      status: 'Available',
      notes: '',
    });
    setPlotModalOpen(true);
  };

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
        category: 'Residential Plot',
        size_value: Number(quickSize) || 5,
        size_unit: quickUnit,
        demand_price: Number(quickPrice) || 0,
        owner_phone: quickPhone.trim(),
        status: 'Available',
      });
      setQuickPlotNo('');
      setQuickPrice('');
      setQuickPhone('');
      onShowToast(`Plot #${cleanPlotNo} (${quickBlock}) added to CRM inventory`);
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
      setEditingPlot(null);
      onShowToast('CRM Plot saved');
      await onRefreshData();
    } catch (err: any) {
      onShowToast(err.message || 'Failed saving plot', 'error');
    } finally {
      setSavingPlot(false);
    }
  };

  const handleImportWebsitePropertyToCrm = async (prop: Property) => {
    try {
      const blockMatch = prop.title.match(/\b([A-G]{1,2}\s*(?:Block|Ext\w*)|Glow\s*Park|Sports\s*Arena|Executive)\b/i);
      const plotMatch = prop.title.match(/(?:plot\s*(?:no|#)?\s*[:#-]?\s*)(\d+[A-Za-z]?)/i);
      await adminSaveCrmItem({
        plot_number: prop.plot_number?.trim() || plotMatch?.[1] || prop.id.slice(-4),
        block: prop.block_name || blockMatch?.[1] || 'Glow Park Block',
        society_phase: prop.society_phase || prop.location || CITI_PHASES[0],
        category: prop.type.toLowerCase().includes('home')
          ? 'House / Villa'
          : prop.type.toLowerCase().includes('commercial')
          ? 'Commercial Plot / Shop'
          : 'Residential Plot',
        size_value: prop.area_size || 5,
        size_unit: prop.area_unit || 'Marla',
        demand_price: prop.price || 0,
        owner_name: prop.agent_name || BUSINESS_IDENTITY.shortName,
        owner_phone: prop.agent_phone || BUSINESS_IDENTITY.phoneDisplay,
        status: prop.purpose === 'rent' ? 'Rented' : 'Available',
        notes: prop.title,
        linked_property_id: prop.id,
      });
      onShowToast(`Imported "${prop.title}" into CRM Plot Inventory`);
      await onRefreshData();
    } catch (err: any) {
      onShowToast(err?.message || 'Import failed', 'error');
    }
  };

  const handleBulkImport = async (e: React.FormEvent) => {
    e.preventDefault();
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return onShowToast('Paste at least one row to import', 'error');
    setBulkImporting(true);
    try {
      const items: Partial<CrmInventoryItem>[] = [];
      for (const line of lines) {
        const parts = (line.includes('\t') ? line.split('\t') : line.split(/[,|]/)).map((s) => s.trim());
        const cleanPlotNo = (parts[0] || '').replace(/^#+/, '');
        if (!cleanPlotNo) continue;

        // Support both "5 Marla" in 4th col OR "5, Marla" across cols 4-5
        const col3 = parts[3] || '5';
        const isCombinedSize = /[a-z]/i.test(col3);
        const sizeVal = parseFloat(col3) || 5;
        const sizeUnit: AreaUnit = isCombinedSize
          ? col3.toLowerCase().includes('kanal')
            ? 'Kanal'
            : 'Marla'
          : (parts[4] as AreaUnit) || 'Marla';
        const priceIdx = isCombinedSize ? 4 : 5;
        const ownerIdx = isCombinedSize ? 5 : 6;
        const phoneIdx = isCombinedSize ? 6 : 7;

        items.push({
          plot_number: cleanPlotNo,
          block: parts[1] || 'Glow Park Block',
          society_phase: parts[2] || CITI_PHASES[0],
          size_value: sizeVal,
          size_unit: sizeUnit,
          demand_price: Number((parts[priceIdx] || '0').replace(/[^0-9]/g, '')) || 0,
          owner_name: isCombinedSize ? parts[ownerIdx] || '' : '',
          owner_phone: parts[isCombinedSize ? phoneIdx : 6] || '',
          notes: isCombinedSize ? parts[7] || '' : parts[7] || '',
          category: 'Residential Plot',
          status: 'Available',
        });
      }
      const count = await adminBulkInsertCrmInventory(items);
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
    const headers = [
      'Plot No',
      'Block',
      'Phase',
      'Category',
      'Size',
      'Unit',
      'Road Width',
      'Features',
      'Demand PKR',
      'Rate/Marla',
      'Owner Name',
      'Owner Phone',
      'Status',
      'Notes',
    ];
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = filteredInventory.map((r) =>
      [
        r.plot_number,
        r.block,
        r.society_phase,
        r.category,
        r.size_value,
        r.size_unit,
        r.road_width || '',
        r.plot_features || '',
        r.demand_price,
        r.rate_per_marla || '',
        r.owner_name || '',
        r.owner_phone || '',
        r.status,
        r.notes || '',
      ]
        .map(esc)
        .join(',')
    );
    const blob = new Blob([[headers.map(esc).join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `property-bank-crm-plots-${todayStr}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    onShowToast(`Exported ${filteredInventory.length} inventory rows to CSV`);
  };

  const handleAddLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLead.name.trim() || !newLead.phone.trim()) return onShowToast('Name and phone required', 'error');
    setSavingLead(true);
    try {
      await submitInquiry({
        name: newLead.name.trim(),
        phone: newLead.phone.trim(),
        type: 'Direct Inquiry',
        status: 'New',
        crm_stage: 'New',
        property_title: `CRM Lead (${newLead.preferred_block} • ${newLead.preferred_size})`,
        preferred_block: newLead.preferred_block,
        preferred_size: newLead.preferred_size,
        budget: newLead.budget,
        follow_up_date: newLead.follow_up_date,
        crm_notes: newLead.crm_notes,
        message: [
          `Manual CRM Lead: ${newLead.preferred_size} in ${newLead.preferred_block}`,
          newLead.budget ? `Budget: ${newLead.budget}` : '',
          newLead.crm_notes ? `Notes: ${newLead.crm_notes}` : '',
        ]
          .filter(Boolean)
          .join('\n'),
      });
      setAddLeadOpen(false);
      setNewLead({
        name: '',
        phone: '',
        preferred_block: 'Glow Park Block',
        preferred_size: '5 Marla',
        budget: '',
        follow_up_date: todayStr,
        crm_notes: '',
      });
      onShowToast('Lead added to pipeline');
      await onRefreshData();
    } catch (err: any) {
      onShowToast(err.message, 'error');
    } finally {
      setSavingLead(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-tab switcher */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-2 flex flex-wrap gap-1.5">
        {[
          { id: 'crm-dashboard', label: 'CRM Dashboard', icon: Layers },
          { id: 'crm-inventory', label: `Plot Inventory (${inventory.length})`, icon: FileSpreadsheet },
          { id: 'crm-leads', label: `Leads Pipeline (${inquiries.length})`, icon: Users },
          { id: 'crm-deals', label: `Deals & Follow-Ups (${metrics.dueFollowUps})`, icon: Handshake },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectSubTab(t.id as CrmSubTab)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeSubTab === t.id
                  ? 'bg-brassGold-500 text-slate-950 font-extrabold shadow'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white">Real Estate CRM Control Hub</h1>
              <p className="text-xs text-slate-400 mt-1">
                Citi Housing Faisalabad plot inventory, live website properties, client leads &amp; follow-up pipeline
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  onSelectSubTab('crm-inventory');
                  handleOpenNewPlotModal();
                }}
                className="px-4 py-2.5 rounded-xl bg-brassGold-500 hover:bg-brassGold-400 text-slate-950 font-extrabold text-xs inline-flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Plot to Inventory</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectSubTab('crm-leads');
                  setAddLeadOpen(true);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs inline-flex items-center gap-1.5"
              >
                <Users className="w-4 h-4 text-emerald-400" />
                <span>+ New Client Lead</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Plot Inventory</div>
              <div className="text-2xl font-black text-white mt-1">{metrics.totalPlots}</div>
              <div className="text-[10px] text-emerald-400 font-bold mt-0.5">{metrics.availablePlots} Available</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Token / Hold</div>
              <div className="text-2xl font-black text-amber-400 mt-1">{metrics.tokenPlots}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Bayana active</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Sold / Closed</div>
              <div className="text-2xl font-black text-emerald-400 mt-1">{metrics.soldPlots + metrics.closedWon}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Completed deals</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Website Ads</div>
              <div className="text-2xl font-black text-brassGold-400 mt-1">{metrics.websiteListings}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Live public listings</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="text-[10px] font-bold text-slate-400 uppercase">New Leads</div>
              <div className="text-2xl font-black text-red-400 mt-1">{metrics.newLeads}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{metrics.totalLeads} Total leads</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Due Follow-Ups</div>
              <div className="text-2xl font-black text-sky-400 mt-1">{metrics.dueFollowUps}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Scheduled today/overdue</div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white">Citi Housing Block-Wise Inventory</h3>
                <p className="text-[11px] text-slate-400">Click any block to open its plots directly in Excel Inventory View</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setInvBlockFilter('All');
                  setInventoryViewMode('sheet');
                  onSelectSubTab('crm-inventory');
                }}
                className="text-xs font-bold text-brassGold-400 hover:underline"
              >
                Open Full Excel Sheet →
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {blockCounts.map(([blk, stats]) => (
                <button
                  key={blk}
                  type="button"
                  onClick={() => {
                    setInvBlockFilter(blk);
                    setInventoryViewMode('sheet');
                    onSelectSubTab('crm-inventory');
                  }}
                  className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-brassGold-500/50 text-left transition-colors"
                >
                  <div className="text-xs font-bold text-white truncate">{blk}</div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    <span className="text-emerald-400 font-bold">{stats.available}</span> Avail / {stats.total} Total
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. EXCEL-STYLE PLOT INVENTORY */}
      {activeSubTab === 'crm-inventory' && (
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black text-white">Plot &amp; Property Inventory (Excel View)</h2>
              <p className="text-xs text-slate-400">
                Instant search by plot #, block, phase, owner phone, or switch to website ads to import into sheet
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExportCrmCsv}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-emerald-300"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
              <button
                type="button"
                onClick={() => setBulkOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
              >
                <Upload className="w-3.5 h-3.5 text-sky-400" />
                <span>Bulk Paste Excel</span>
              </button>
              <button
                type="button"
                onClick={handleOpenNewPlotModal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brassGold-500 text-slate-950 text-xs font-extrabold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Full Plot Modal</span>
              </button>
            </div>
          </div>

          {/* Dataset Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setInventoryViewMode('sheet')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                inventoryViewMode === 'sheet'
                  ? 'bg-brassGold-500/15 border-brassGold-500 text-brassGold-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Dealer Plot Inventory ({inventory.length})
            </button>
            <button
              type="button"
              onClick={() => setInventoryViewMode('website')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                inventoryViewMode === 'website'
                  ? 'bg-brassGold-500/15 border-brassGold-500 text-brassGold-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              All Website Properties / Ads ({properties.length})
            </button>
          </div>

          {/* Search & Multi-Filters */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-brassGold-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={invSearch}
                  onChange={(e) => setInvSearch(e.target.value)}
                  placeholder="Instant search: 142, Glow Park, 5 Marla, Owner phone..."
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                />
                {invSearch && (
                  <button
                    type="button"
                    onClick={() => setInvSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="md:col-span-2">
                <select
                  value={invBlockFilter}
                  onChange={(e) => setInvBlockFilter(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-2.5 py-2 text-xs text-white"
                >
                  <option value="All">All Blocks</option>
                  {availableBlocks.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <select
                  value={invPhaseFilter}
                  onChange={(e) => setInvPhaseFilter(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-2.5 py-2 text-xs text-white"
                >
                  <option value="All">All Phases</option>
                  {CITI_PHASES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3 flex gap-2">
                <select
                  value={invSizeFilter}
                  onChange={(e) => setInvSizeFilter(e.target.value)}
                  className="flex-1 min-w-0 rounded-xl bg-slate-950 border border-slate-800 px-2 py-2 text-xs text-white"
                >
                  <option value="All">All Sizes</option>
                  <option value="5 Marla">5 Marla</option>
                  <option value="7 Marla">7 Marla</option>
                  <option value="10 Marla">10 Marla</option>
                  <option value="1 Kanal">1 Kanal</option>
                  <option value="2 Kanal">2 Kanal</option>
                </select>
                <select
                  value={invStatusFilter}
                  onChange={(e) => setInvStatusFilter(e.target.value)}
                  className="flex-1 min-w-0 rounded-xl bg-slate-950 border border-slate-800 px-2 py-2 text-xs text-white"
                >
                  <option value="All">All Statuses</option>
                  {INVENTORY_STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase text-slate-400 mr-1 inline-flex items-center gap-1">
                <Filter className="w-3 h-3" /> Quick Block:
              </span>
              {['All', 'Glow Park Block', 'Sports Arena Block', 'Executive Block', 'A Block', 'B Block', 'C Block', 'D Block', 'E Block', 'F Block', 'AA Block', 'BB Block'].map((blk) => (
                <button
                  key={blk}
                  type="button"
                  onClick={() => setInvBlockFilter(blk)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                    invBlockFilter === blk
                      ? 'bg-brassGold-500 text-slate-950'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {blk}
                </button>
              ))}
            </div>
          </div>

          {inventoryViewMode === 'sheet' ? (
            <>
              {/* Quick Inline Add Row (Responsive min-w-0 prevents any column overlap at 1024px) */}
              <form onSubmit={handleQuickAdd} className="bg-slate-900 border border-dashed border-brassGold-500/40 rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-brassGold-300 uppercase">Quick Inline Plot Add</span>
                  <span className="text-[11px] text-slate-400">Fast 1-line plot entry</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2">
                  <input
                    type="text"
                    placeholder="Plot # *"
                    value={quickPlotNo}
                    onChange={(e) => setQuickPlotNo(e.target.value)}
                    className="min-w-0 rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-2 text-xs text-white"
                  />
                  <select
                    value={quickBlock}
                    onChange={(e) => setQuickBlock(e.target.value)}
                    className="min-w-0 rounded-lg bg-slate-950 border border-slate-700 px-2 py-2 text-xs text-white"
                  >
                    {availableBlocks.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <select
                    value={quickPhase}
                    onChange={(e) => setQuickPhase(e.target.value)}
                    className="min-w-0 xl:col-span-2 rounded-lg bg-slate-950 border border-slate-700 px-2 py-2 text-xs text-white"
                  >
                    {CITI_PHASES.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  <div className="min-w-0 flex gap-1">
                    <input
                      type="number"
                      step={0.5}
                      value={quickSize}
                      onChange={(e) => setQuickSize(e.target.value)}
                      aria-label="Quick Plot Size"
                      className="w-14 min-w-0 rounded-lg bg-slate-950 border border-slate-700 px-2 py-2 text-xs text-white"
                    />
                    <select
                      value={quickUnit}
                      onChange={(e) => setQuickUnit(e.target.value as AreaUnit)}
                      aria-label="Quick Plot Unit"
                      className="flex-1 min-w-0 rounded-lg bg-slate-950 border border-slate-700 px-1.5 py-2 text-xs text-white"
                    >
                      {AREA_UNITS.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="number"
                    placeholder="Demand PKR"
                    value={quickPrice}
                    onChange={(e) => setQuickPrice(e.target.value)}
                    className="min-w-0 rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-2 text-xs text-white"
                  />
                  <input
                    type="tel"
                    placeholder="Owner Phone"
                    value={quickPhone}
                    onChange={(e) => setQuickPhone(e.target.value)}
                    className="min-w-0 rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-2 text-xs text-white"
                  />
                  <button
                    type="submit"
                    disabled={quickAdding}
                    className="min-w-0 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-3"
                  >
                    {quickAdding ? 'Adding...' : '+ Add Row'}
                  </button>
                </div>
              </form>

              {/* Inventory Table */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                      <th className="p-3">Plot #</th>
                      <th className="p-3">Block / Phase</th>
                      <th className="p-3">Size &amp; Features</th>
                      <th className="p-3">Demand PKR</th>
                      <th className="p-3">Owner</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {filteredInventory.length > 0 ? (
                      filteredInventory.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-800/40">
                          <td className="p-3">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-lg bg-brassGold-500/15 border border-brassGold-500/40 text-brassGold-300 font-extrabold">
                              #{item.plot_number.replace(/^#+/, '')}
                            </span>
                            <div className="text-[10px] text-slate-500 mt-1">{item.category}</div>
                          </td>
                          <td className="p-3">
                            <div className="font-bold text-white">{item.block}</div>
                            <div className="text-[11px] text-slate-400">{item.society_phase}</div>
                          </td>
                          <td className="p-3">
                            <div className="font-semibold">
                              {item.size_value} {item.size_unit}
                              {item.road_width ? ` • ${item.road_width}` : ''}
                            </div>
                            {item.plot_features && <div className="text-[10px] text-amber-300">{item.plot_features}</div>}
                            {item.notes && <div className="text-[10px] text-slate-400 line-clamp-1 max-w-xs">{item.notes}</div>}
                          </td>
                          <td className="p-3 font-bold text-emerald-300">
                            {item.demand_price > 0 ? `PKR ${formatPKRPrice(item.demand_price)}` : 'Call / Net'}
                            {item.rate_per_marla ? <div className="text-[10px] text-slate-400">@{formatPKRPrice(item.rate_per_marla)}/M</div> : null}
                          </td>
                          <td className="p-3 text-slate-300">
                            <div>{item.owner_name || item.deal_type || '—'}</div>
                            {item.owner_phone ? (
                              <a
                                href={buildWhatsAppHref(`Assalam-o-Alaikum, regarding Plot #${item.plot_number} (${item.block})`, item.owner_phone)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] text-emerald-400 hover:underline inline-flex items-center gap-1 font-bold"
                              >
                                <Phone className="w-3 h-3" />
                                <span>{item.owner_phone}</span>
                              </a>
                            ) : (
                              <span className="text-[10px] text-slate-500">No phone</span>
                            )}
                          </td>
                          <td className="p-3">
                            <select
                              value={item.status}
                              onChange={async (e) => {
                                try {
                                  await adminSaveCrmItem({ ...item, status: e.target.value as any });
                                  onShowToast(`Plot #${item.plot_number} marked ${e.target.value}`);
                                  await onRefreshData();
                                } catch (err: any) {
                                  onShowToast(err.message || 'Failed updating status', 'error');
                                }
                              }}
                              className="rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 text-[11px] font-bold text-white"
                            >
                              {INVENTORY_STATUSES.map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </td>
                          <td className="p-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onPublishPlotToWebsite(item)}
                                title="Publish to Website"
                                className="px-2 py-1 rounded-lg bg-brassGold-500/20 text-brassGold-300 hover:bg-brassGold-500 hover:text-slate-950 inline-flex items-center gap-1 text-[11px] font-bold"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" />
                                <span>Post Ad</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingPlot(item);
                                  setPlotModalOpen(true);
                                }}
                                title="Edit Plot"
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
                                      await onRefreshData();
                                    },
                                  })
                                }
                                title="Delete Plot"
                                className="p-1.5 rounded-lg bg-red-950/60 text-red-400 hover:bg-red-600 hover:text-white"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500">
                          No plots found matching current filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            /* ALL WEBSITE PROPERTIES / ADS VIEW */
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                    <th className="p-3.5">Listing Title</th>
                    <th className="p-3.5">Type / Purpose</th>
                    <th className="p-3.5">Size</th>
                    <th className="p-3.5">Demand</th>
                    <th className="p-3.5">Location</th>
                    <th className="p-3.5 text-right">CRM Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredWebsiteProperties.length > 0 ? (
                    filteredWebsiteProperties.map((prop) => (
                      <tr key={prop.id} className="hover:bg-slate-800/40">
                        <td className="p-3.5">
                          <div className="font-bold text-white line-clamp-1">{prop.title}</div>
                          <div className="text-[10px] text-slate-500 font-mono">{prop.id}</div>
                        </td>
                        <td className="p-3.5">
                          <span className="text-slate-200 font-semibold">{prop.type}</span>
                          <div className="text-[10px] text-emerald-400 font-bold uppercase">
                            {prop.purpose === 'buy' ? 'For Sale' : 'For Rent'}
                          </div>
                        </td>
                        <td className="p-3.5 text-slate-300 font-bold">
                          {prop.area_size} {prop.area_unit}
                        </td>
                        <td className="p-3.5 font-black text-brassGold-400">PKR {formatPKRPrice(prop.price)}</td>
                        <td className="p-3.5 text-slate-300">{prop.location}</td>
                        <td className="p-3.5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleImportWebsitePropertyToCrm(prop)}
                              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-[11px]"
                            >
                              + Save to Plot Sheet
                            </button>
                            <button
                              type="button"
                              onClick={() => onEditWebsiteProperty(prop)}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                              title="Edit Website Listing"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <a
                              href={`/property/${prop.slug || prop.id}/`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-brassGold-400"
                              title="View Live"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-500">
                        No website properties matched your filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 3. LEADS PIPELINE */}
      {activeSubTab === 'crm-leads' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black text-white">Client Leads Pipeline</h2>
              <p className="text-xs text-slate-400">Manage popup leads, direct inquiries, walk-ins, follow-ups &amp; plot matching</p>
            </div>
            <button
              type="button"
              onClick={() => setAddLeadOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brassGold-500 text-slate-950 text-xs font-extrabold"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Lead</span>
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={leadSearch}
                onChange={(e) => setLeadSearch(e.target.value)}
                placeholder="Search leads by name, phone, block, budget or notes..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['All', ...CRM_STAGES].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setLeadStageFilter(st)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors ${
                    leadStageFilter === st
                      ? 'bg-brassGold-500 text-slate-950 font-extrabold'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredLeads.length > 0 ? (
              filteredLeads.map((lead) => {
                const matchingPlots = matchedLeadId === lead.id ? getMatchingPlotsForLead(lead) : [];
                const matchCount = getMatchingPlotsForLead(lead).length;
                return (
                  <div key={lead.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-extrabold text-sm text-white">{lead.name}</span>
                          <span className="text-xs text-brassGold-300 font-bold">{lead.phone}</span>
                          {lead.property_title && (
                            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] font-bold text-slate-300">
                              {lead.property_title}
                            </span>
                          )}
                        </div>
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
                            const val = e.target.value;
                            const mappedStatus = val === 'New' ? 'New' : val === 'Closed Won' || val === 'Lost' ? 'Closed' : 'Contacted';
                            try {
                              await adminUpdateInquiry(lead.id, { crm_stage: val, status: mappedStatus });
                              onShowToast('CRM stage updated');
                              await onRefreshData();
                            } catch (err: any) {
                              onShowToast(err.message || 'Failed updating stage', 'error');
                            }
                          }}
                          className="rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-xs font-bold text-white"
                        >
                          {CRM_STAGES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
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

                    {lead.message && <p className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl whitespace-pre-line">{lead.message}</p>}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-2">
                        <a href={`tel:${lead.phone}`} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs font-bold text-white">
                          <Phone className="w-3 h-3" /> Call
                        </a>
                        <a
                          href={buildWhatsAppHref(`Assalam-o-Alaikum ${lead.name}, regarding your Citi Housing inquiry with Property Bank...`, lead.phone)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-xs font-bold text-white"
                        >
                          <MessageCircle className="w-3 h-3" /> WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => setMatchedLeadId(matchedLeadId === lead.id ? null : lead.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brassGold-500/20 text-brassGold-300 text-xs font-bold"
                        >
                          Matching Plots ({matchCount})
                        </button>
                      </div>

                      {editingNoteId === lead.id ? (
                        <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                          <input
                            type="text"
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1 text-xs text-white"
                            placeholder="Add CRM note..."
                          />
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
                          <button
                            type="button"
                            onClick={() => setEditingNoteId(null)}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs"
                          >
                            Cancel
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
              })
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-xs text-slate-500">
                No leads found in this stage.
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. DEALS & FOLLOW-UPS TRACKER */}
      {activeSubTab === 'crm-deals' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-sky-400" />
                <span>Scheduled Follow-ups ({followUpLeads.length})</span>
              </h2>
              <p className="text-[11px] text-slate-400">Clients with active callback or site visit dates</p>
            </div>
            <div className="space-y-2.5">
              {followUpLeads.length > 0 ? (
                followUpLeads.map((lead) => {
                  const isDue = (lead.follow_up_date || '') <= todayStr;
                  return (
                    <div
                      key={lead.id}
                      className={`p-3.5 rounded-2xl border space-y-2 ${
                        isDue ? 'bg-amber-950/20 border-amber-500/40' : 'bg-slate-950 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-xs text-white">{lead.name}</div>
                          <div className="text-[11px] text-emerald-400 font-bold">{lead.phone}</div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                            isDue ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {lead.follow_up_date === todayStr ? 'DUE TODAY' : lead.follow_up_date}
                        </span>
                      </div>
                      {lead.crm_notes && <p className="text-[11px] text-slate-300">{lead.crm_notes}</p>}
                      <div className="flex items-center gap-2">
                        <a
                          href={buildWhatsAppHref(`Assalam-o-Alaikum ${lead.name}, following up on your Citi Housing inquiry.`, lead.phone)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
                        >
                          WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await adminUpdateInquiry(lead.id, { crm_stage: 'Closed Won', status: 'Closed' });
                              onShowToast(`${lead.name} marked Closed Won!`);
                              await onRefreshData();
                            } catch (err: any) {
                              onShowToast(err.message || 'Update failed', 'error');
                            }
                          }}
                          className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[11px] font-bold"
                        >
                          Mark Won
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-6 text-center text-xs text-slate-500">
                  No scheduled follow-ups yet. Set a Follow-up Date on any lead in the Pipeline tab.
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Handshake className="w-4 h-4 text-brassGold-400" />
                <span>Token / Bayana &amp; Sold Plots ({tokenAndSoldPlots.length})</span>
              </h2>
              <p className="text-[11px] text-slate-400">Active bayana holds and completed plot deals</p>
            </div>
            <div className="space-y-2.5">
              {tokenAndSoldPlots.length > 0 ? (
                tokenAndSoldPlots.map((plot) => (
                  <div key={plot.id} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-black text-xs text-white">
                        Plot #{plot.plot_number} • {plot.block}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {plot.size_value} {plot.size_unit} • {plot.society_phase}
                      </div>
                      <div className="text-xs font-black text-brassGold-400 mt-0.5">
                        {plot.demand_price > 0 ? `PKR ${formatPKRPrice(plot.demand_price)}` : 'Negotiated'}
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-black ${
                        plot.status === 'Sold'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      }`}
                    >
                      {plot.status}
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-xs text-slate-500">
                  No plots currently marked Token / Hold or Sold.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Plot Modal */}
      {plotModalOpen && editingPlot && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSavePlotModal} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-3 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-white">
                {editingPlot.id ? `Edit CRM Plot #${editingPlot.plot_number}` : 'Add CRM Plot Inventory Item'}
              </h3>
              <button type="button" onClick={() => setPlotModalOpen(false)}>
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <input
                type="text"
                required
                placeholder="Plot Number *"
                value={editingPlot.plot_number || ''}
                onChange={(e) => setEditingPlot({ ...editingPlot, plot_number: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              />
              <div>
                <input
                  list="pb-crm-blocks-list"
                  placeholder="Block *"
                  value={editingPlot.block || ''}
                  onChange={(e) => setEditingPlot({ ...editingPlot, block: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                />
                <datalist id="pb-crm-blocks-list">
                  {availableBlocks.map((b) => (
                    <option key={b} value={b} />
                  ))}
                </datalist>
              </div>
              <div className="col-span-2">
                <input
                  list="pb-crm-phases-list"
                  placeholder="Society Phase / Road"
                  value={editingPlot.society_phase || ''}
                  onChange={(e) => setEditingPlot({ ...editingPlot, society_phase: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                />
                <datalist id="pb-crm-phases-list">
                  {CITI_PHASES.map((p) => (
                    <option key={p} value={p} />
                  ))}
                </datalist>
              </div>
              <select
                value={editingPlot.category || 'Residential Plot'}
                onChange={(e) => setEditingPlot({ ...editingPlot, category: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              >
                {PLOT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <select
                value={editingPlot.status || 'Available'}
                onChange={(e) => setEditingPlot({ ...editingPlot, status: e.target.value as any })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              >
                {INVENTORY_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <input
                type="number"
                step={0.5}
                placeholder="Size"
                value={editingPlot.size_value ?? 5}
                onChange={(e) => setEditingPlot({ ...editingPlot, size_value: Number(e.target.value) })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              />
              <select
                value={editingPlot.size_unit || 'Marla'}
                onChange={(e) => setEditingPlot({ ...editingPlot, size_unit: e.target.value as AreaUnit })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              >
                {AREA_UNITS.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Demand Price PKR"
                value={editingPlot.demand_price ?? ''}
                onChange={(e) => setEditingPlot({ ...editingPlot, demand_price: Number(e.target.value) })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              />
              <input
                type="text"
                placeholder="Road Width (e.g. 40 ft)"
                value={editingPlot.road_width || ''}
                onChange={(e) => setEditingPlot({ ...editingPlot, road_width: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              />
              <select
                value={editingPlot.deal_type || 'Direct Owner'}
                onChange={(e) => setEditingPlot({ ...editingPlot, deal_type: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              >
                <option value="Direct Owner">Direct Owner</option>
                <option value="Dealer / Mandate">Dealer / Mandate</option>
                <option value="Company File">Company File</option>
              </select>
              <input
                type="text"
                placeholder="Features (e.g. Corner, Park Facing)"
                value={editingPlot.plot_features || ''}
                onChange={(e) => setEditingPlot({ ...editingPlot, plot_features: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              />
              <input
                type="text"
                placeholder="Owner Name"
                value={editingPlot.owner_name || ''}
                onChange={(e) => setEditingPlot({ ...editingPlot, owner_name: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              />
              <input
                type="tel"
                placeholder="Owner Phone"
                value={editingPlot.owner_phone || ''}
                onChange={(e) => setEditingPlot({ ...editingPlot, owner_phone: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              />
              <textarea
                rows={2}
                placeholder="Private CRM Notes"
                value={editingPlot.notes || ''}
                onChange={(e) => setEditingPlot({ ...editingPlot, notes: e.target.value })}
                className="col-span-2 rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
              />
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
          <form onSubmit={handleBulkImport} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm text-white">Bulk Import Plots (Excel / CSV Paste)</h3>
              <button type="button" onClick={() => setBulkOpen(false)}>
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Format per line (comma or tab separated): PlotNo, Block, Phase, Size, Unit, DemandPKR, OwnerPhone
            </p>
            <textarea
              rows={6}
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              placeholder="142, Glow Park Block, Samundri Road (Phase 2), 5, Marla, 4850000, 03001234567"
              className="w-full rounded-xl bg-slate-950 border border-slate-700 p-3 text-xs text-white font-mono"
            />
            <button type="submit" disabled={bulkImporting} className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs">
              {bulkImporting ? 'Importing...' : 'Import Plots'}
            </button>
          </form>
        </div>
      )}

      {/* Add Lead Modal */}
      {addLeadOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleAddLeadSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm text-white">Add Walk-in / Phone Lead</h3>
              <button type="button" onClick={() => setAddLeadOpen(false)}>
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <input
              type="text"
              required
              placeholder="Client Name *"
              value={newLead.name}
              onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
              className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white"
            />
            <input
              type="tel"
              required
              placeholder="Phone / WhatsApp *"
              value={newLead.phone}
              onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
              className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newLead.preferred_block}
                onChange={(e) => setNewLead({ ...newLead, preferred_block: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white"
              >
                {availableBlocks.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Size (e.g. 5 Marla)"
                value={newLead.preferred_size}
                onChange={(e) => setNewLead({ ...newLead, preferred_size: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Budget"
                value={newLead.budget}
                onChange={(e) => setNewLead({ ...newLead, budget: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white"
              />
              <input
                type="date"
                value={newLead.follow_up_date}
                onChange={(e) => setNewLead({ ...newLead, follow_up_date: e.target.value })}
                className="rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Notes"
              value={newLead.crm_notes}
              onChange={(e) => setNewLead({ ...newLead, crm_notes: e.target.value })}
              className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-xs text-white"
            />
            <button type="submit" disabled={savingLead} className="w-full py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold text-xs">
              {savingLead ? 'Saving...' : 'Save Lead'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
