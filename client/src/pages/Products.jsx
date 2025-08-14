import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Env } from '../main.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Filters from '../components/Filters.jsx';
import { useSearch } from '../contexts/SearchContext.jsx';
import { motion, AnimatePresence } from 'framer-motion';

export default function Products() {
  const [params] = useSearchParams();
  const [list, setList] = useState([]);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(params.get('category') || '');
  const [max, setMax] = useState('');
  const { term } = useSearch();

  useEffect(() => {
    fetch(`${Env.API_URL}/api/products`)
      .then(r => r.json())
      .then(setList);
  }, []);

  useEffect(() => {
    setCat(params.get('category') || '');
  }, [params]);

  const categories = useMemo(() => Array.from(new Set(list.map(p => p.category))), [list]);

  const filtered = useMemo(() => {
    const t = (term || q || '').toLowerCase();
    return list.filter(p => {
      const matchesQ = p.name.toLowerCase().includes(t);
      const matchesCat = cat ? p.category === cat : true;
      const matchesMax = max ? p.price <= Number(max) : true;
      return matchesQ && matchesCat && matchesMax;
    });
  }, [term, q, cat, max, list]);

  return (
    <div>
      <h2>Products</h2>
      <Filters q={q} setQ={setQ} cat={cat} setCat={setCat} max={max} setMax={setMax} categories={categories} />

      <div className="section grid">
        <AnimatePresence>
          {filtered.map((p, index) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <ProductCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && <div className="muted">No products match your filters.</div>}
      </div>
    </div>
  );
}
