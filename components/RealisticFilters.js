'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, SlidersHorizontal } from 'lucide-react';

export default function RealisticFilters({ onFilterChange }) {
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedAgeGroups, setSelectedAgeGroups] = useState([]);

  const sizes = ['0-3M', '3-6M', '6-12M', '1-2Y', '2-3Y', '3-4Y', '4-5Y', '5-6Y', '6-7Y', '7-8Y', '8-9Y', '9-10Y'];
  const colors = [
    { name: 'Pink', hex: '#ff6eb4' },
    { name: 'Blue', hex: '#4dabf7' },
    { name: 'White', hex: '#ffffff' },
    { name: 'Red', hex: '#ff6b6b' },
    { name: 'Purple', hex: '#b197fc' },
    { name: 'Yellow', hex: '#ffd43b' },
  ];
  const ageGroups = ['0-1 Years', '1-3 Years', '3-5 Years', '5-8 Years', '8-12 Years'];

  const toggleSize = (size) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const toggleAgeGroup = (age) => {
    setSelectedAgeGroups(prev =>
      prev.includes(age) ? prev.filter(a => a !== age) : [...prev, age]
    );
  };

  const clearAll = () => {
    setPriceRange([0, 10000]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedAgeGroups([]);
  };

  const activeFiltersCount = selectedSizes.length + selectedColors.length + selectedAgeGroups.length;

  return (
    <div style={{ borderTop: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '16px 20px' }}>
        {/* Filter Toggle Button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="font-body"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: showFilters ? '#ff6eb4' : '#fff',
            color: showFilters ? '#fff' : '#1a1a1a',
            border: '1px solid #ff6eb4',
            borderRadius: 6,
            padding: '10px 18px',
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <SlidersHorizontal size={16} />
          Filters
          {activeFiltersCount > 0 && (
            <span style={{
              background: showFilters ? '#fff' : '#ff6eb4',
              color: showFilters ? '#ff6eb4' : '#fff',
              borderRadius: '50%',
              width: 20,
              height: 20,
              fontSize: 11,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600
            }}>{activeFiltersCount}</span>
          )}
        </button>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ paddingTop: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
                
                {/* Price Range */}
                <div>
                  <div className="font-body" style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a', marginBottom: 12 }}>Price Range</div>
                  <div style={{ padding: '12px 16px', background: '#fff', borderRadius: 8, border: '1px solid #e0e0e0' }}>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="500"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      style={{ width: '100%', accentColor: '#ff6eb4' }}
                    />
                    <div className="font-body" style={{ fontSize: 12, color: '#666', marginTop: 8 }}>
                      ₹0 - ₹{priceRange[1].toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Sizes */}
                <div>
                  <div className="font-body" style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a', marginBottom: 12 }}>Size</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
                        className="font-body"
                        style={{
                          padding: '6px 12px',
                          fontSize: 11,
                          border: '1px solid',
                          borderColor: selectedSizes.includes(size) ? '#ff6eb4' : '#e0e0e0',
                          background: selectedSizes.includes(size) ? '#ff6eb4' : '#fff',
                          color: selectedSizes.includes(size) ? '#fff' : '#666',
                          borderRadius: 6,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <div className="font-body" style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a', marginBottom: 12 }}>Color</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    {colors.map(color => (
                      <button
                        key={color.name}
                        onClick={() => toggleColor(color.name)}
                        title={color.name}
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          background: color.hex,
                          border: '3px solid',
                          borderColor: selectedColors.includes(color.name) ? '#ff6eb4' : color.hex === '#ffffff' ? '#e0e0e0' : color.hex,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          boxShadow: selectedColors.includes(color.name) ? '0 0 0 2px #fff, 0 0 0 4px #ff6eb4' : 'none'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Age Groups */}
                <div>
                  <div className="font-body" style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a', marginBottom: 12 }}>Age Group</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {ageGroups.map(age => (
                      <label key={age} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={selectedAgeGroups.includes(age)}
                          onChange={() => toggleAgeGroup(age)}
                          style={{ accentColor: '#ff6eb4', width: 16, height: 16, cursor: 'pointer' }}
                        />
                        <span className="font-body" style={{ fontSize: 12, color: '#666' }}>{age}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clear All Button */}
              {activeFiltersCount > 0 && (
                <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid #e0e0e0' }}>
                  <button
                    onClick={clearAll}
                    className="font-body"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 16px',
                      fontSize: 12,
                      color: '#ff6eb4',
                      background: 'transparent',
                      border: '1px solid #ff6eb4',
                      borderRadius: 6,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#ff6eb4';
                      e.currentTarget.style.color = '#fff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#ff6eb4';
                    }}
                  >
                    <X size={14} />
                    Clear All Filters
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
