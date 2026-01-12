'use client';

import { useEffect, useRef, useCallback } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulsePhase: number;
  connections: number[];
}

interface Signal {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
}

interface NeuralNetworkProps {
  className?: string;
  nodeCount?: number;
  connectionDistance?: number;
  nodeColor?: string;
  connectionColor?: string;
  signalColor?: string;
}

export default function NeuralNetwork({
  className = '',
  nodeCount = 80,
  connectionDistance = 200,
  nodeColor = '#00F5FF',
  connectionColor = 'rgba(0, 245, 255, 0.15)',
  signalColor = '#D4AF37',
}: NeuralNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const nodesRef = useRef<Node[]>([]);
  const signalsRef = useRef<Signal[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  const initNodes = useCallback((width: number, height: number) => {
    const nodes: Node[] = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        pulsePhase: Math.random() * Math.PI * 2,
        connections: [],
      });
    }
    return nodes;
  }, [nodeCount]);

  const updateConnections = useCallback((nodes: Node[], distance: number) => {
    nodes.forEach((node, i) => {
      node.connections = [];
      nodes.forEach((other, j) => {
        if (i !== j) {
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < distance) {
            node.connections.push(j);
          }
        }
      });
    });
  }, []);

  const createSignal = useCallback(() => {
    const nodes = nodesRef.current;
    if (nodes.length === 0) return;
    
    const fromIndex = Math.floor(Math.random() * nodes.length);
    const node = nodes[fromIndex];
    if (node.connections.length > 0) {
      const toIndex = node.connections[Math.floor(Math.random() * node.connections.length)];
      signalsRef.current.push({
        fromNode: fromIndex,
        toNode: toIndex,
        progress: 0,
        speed: 0.02 + Math.random() * 0.02,
      });
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      
      nodesRef.current = initNodes(rect.width, rect.height);
      updateConnections(nodesRef.current, connectionDistance);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    let lastSignalTime = 0;
    const signalInterval = 100;

    const animate = (timestamp: number) => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const nodes = nodesRef.current;
      const signals = signalsRef.current;
      const mouse = mouseRef.current;

      // Update node positions
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        node.pulsePhase += 0.02;

        // Boundary bouncing
        if (node.x < 0 || node.x > rect.width) node.vx *= -1;
        if (node.y < 0 || node.y > rect.height) node.vy *= -1;

        // Mouse interaction
        if (mouse.active) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const force = (150 - dist) / 150;
            node.vx += (dx / dist) * force * 0.1;
            node.vy += (dy / dist) * force * 0.1;
          }
        }

        // Speed limit
        const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
        if (speed > 2) {
          node.vx = (node.vx / speed) * 2;
          node.vy = (node.vy / speed) * 2;
        }
      });

      // Update connections periodically
      if (timestamp % 60 < 16) {
        updateConnections(nodes, connectionDistance);
      }

      // Draw connections
      nodes.forEach((node, i) => {
        node.connections.forEach((j) => {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const opacity = Math.max(0, 1 - dist / connectionDistance) * 0.3;

          ctx.beginPath();
          ctx.strokeStyle = connectionColor.replace('0.15', String(opacity));
          ctx.lineWidth = 1;
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
        });
      });

      // Create new signals
      if (timestamp - lastSignalTime > signalInterval) {
        createSignal();
        createSignal();
        lastSignalTime = timestamp;
      }

      // Draw and update signals
      signalsRef.current = signals.filter((signal) => {
        signal.progress += signal.speed;
        if (signal.progress >= 1) return false;

        const from = nodes[signal.fromNode];
        const to = nodes[signal.toNode];
        const x = from.x + (to.x - from.x) * signal.progress;
        const y = from.y + (to.y - from.y) * signal.progress;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 8);
        gradient.addColorStop(0, signalColor);
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      // Draw nodes
      nodes.forEach((node) => {
        const pulse = 0.5 + Math.sin(node.pulsePhase) * 0.5;
        const radius = node.radius * (1 + pulse * 0.3);

        // Glow effect
        const gradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, radius * 4
        );
        gradient.addColorStop(0, nodeColor);
        gradient.addColorStop(0.3, `${nodeColor}40`);
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(node.x, node.y, radius * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.fillStyle = nodeColor;
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [initNodes, updateConnections, createSignal, connectionDistance, nodeColor, connectionColor, signalColor]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      aria-hidden="true"
    />
  );
}

