'use client';

import { useState } from 'react';
import { Users, Plus, Download, Shield, Share2, ArrowLeft, Trash2 } from 'lucide-react';
import Link from 'next/link';

interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  children: FamilyMember[];
}

export default function FamilyTreeBuilder() {
  const [tree, setTree] = useState<FamilyMember>({
    id: 'root',
    name: 'Ancestor Name',
    relation: 'Head of Lineage',
    children: []
  });

  const addChild = (parentId: string) => {
    const newMember: FamilyMember = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'New Member',
      relation: 'Descendant',
      children: []
    };

    const updateTree = (node: FamilyMember): FamilyMember => {
      if (node.id === parentId) {
        return { ...node, children: [...node.children, newMember] };
      }
      return { ...node, children: node.children.map(updateTree) };
    };

    setTree(updateTree(tree));
  };

  const deleteMember = (id: string) => {
    if (id === 'root') return;
    const updateTree = (node: FamilyMember): FamilyMember => {
      return { ...node, children: node.children.filter(c => c.id !== id).map(updateTree) };
    };
    setTree(updateTree(tree));
  };

  const renderNode = (node: FamilyMember) => (
    <div key={node.id} className="flex flex-col items-center">
      <div className="relative p-6 bg-white border-2 border-amber-200 rounded-3xl shadow-sm hover:shadow-xl transition group min-w-[200px]">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-900 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest">
          {node.relation}
        </div>
        
        <input 
          type="text" 
          value={node.name}
          onChange={(e) => {
            const updateName = (n: FamilyMember): FamilyMember => {
              if (n.id === node.id) return { ...n, name: e.target.value };
              return { ...n, children: n.children.map(updateName) };
            };
            setTree(updateName(tree));
          }}
          className="text-lg font-black text-slate-900 text-center w-full focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg p-1"
        />

        <div className="mt-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition">
          <button 
            onClick={() => addChild(node.id)}
            className="p-2 bg-amber-50 text-amber-600 rounded-xl hover:bg-amber-100"
            title="Add Child"
          >
            <Plus className="w-4 h-4" />
          </button>
          {node.id !== 'root' && (
            <button 
              onClick={() => deleteMember(node.id)}
              className="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {node.children.length > 0 && (
        <div className="flex gap-12 mt-12 relative pt-12">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-12 bg-amber-200"></div>
          {node.children.map(renderNode)}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div>
            <Link href="/knowledge-hub" className="inline-flex items-center gap-2 text-slate-500 font-bold mb-4 hover:text-amber-900 transition">
              <ArrowLeft className="w-4 h-4" />
              Back to Hub
            </Link>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <Users className="w-10 h-10 text-amber-900" />
              Lineage Documenter
            </h1>
            <p className="text-slate-500 font-medium mt-2">Map your family tree and preserve your Igbo lineage for eternity.</p>
          </div>

          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-2xl font-black text-slate-700 hover:bg-slate-50 transition">
              <Download className="w-5 h-5" />
              Export RIS/JSON
            </button>
            <button className="flex items-center gap-2 bg-amber-900 text-white px-8 py-3 rounded-2xl font-black hover:bg-amber-950 transition shadow-lg shadow-amber-900/20">
              <Shield className="w-5 h-5" />
              Request Scholarly Verification
            </button>
          </div>
        </header>

        <div className="bg-white border border-slate-100 rounded-[3rem] p-12 shadow-2xl shadow-slate-200 overflow-auto min-h-[600px] flex justify-center">
          <div className="inline-block p-12">
            {renderNode(tree)}
          </div>
        </div>

        <div className="mt-12 p-8 bg-indigo-50 border border-indigo-100 rounded-3xl flex items-center gap-6">
          <div className="p-4 bg-indigo-600 text-white rounded-2xl">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-indigo-900 mb-1">Ancestry.com Integration (Demo)</h3>
            <p className="text-indigo-700 font-medium">Export your tree to global genealogical databases or share with the IKENGA Community.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
