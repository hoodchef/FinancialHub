'use client';

import { useEffect, useRef } from 'react';

interface Props {
  symbol: string;
  data?: number[];
}

export default function StockChart({ symbol, data }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Generate sample data if not provided
    const prices = data || Array.from({ length: 30 }, (_, i) => 
      100 + Math.sin(i / 5) * 10 + Math.random() * 5
    );

    // Set canvas size
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Calculate dimensions
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    const padding = 20;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Find min and max values
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const range = max - min;

    // Draw grid lines
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padding + (chartHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Draw the line chart
    ctx.strokeStyle = prices[prices.length - 1] > prices[0] ? '#10b981' : '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();

    prices.forEach((price, index) => {
      const x = padding + (chartWidth / (prices.length - 1)) * index;
      const y = padding + chartHeight - ((price - min) / range) * chartHeight;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Draw area under the line
    ctx.fillStyle = prices[prices.length - 1] > prices[0] 
      ? 'rgba(16, 185, 129, 0.1)' 
      : 'rgba(239, 68, 68, 0.1)';
    
    ctx.beginPath();
    prices.forEach((price, index) => {
      const x = padding + (chartWidth / (prices.length - 1)) * index;
      const y = padding + chartHeight - ((price - min) / range) * chartHeight;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.lineTo(width - padding, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();
    ctx.fill();

  }, [data]);

  return (
    <div className="w-full h-full">
      <canvas 
        ref={canvasRef}
        className="w-full h-full"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
