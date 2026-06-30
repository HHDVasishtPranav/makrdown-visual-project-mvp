import type { CSSProperties } from 'react'
import type { GraphData, GraphEdge, GraphNode } from '../types/graph'

const NODE_LINE = /^node\(([^)]+)\):\s*(.+)$/i
const ALT_NODE_LINE = /^\(\(\s*([^,()]+)\s*,\s*(.+?)\s*\)\)$/
const EDGE_LINE = /^(.+?)\s*->\s*(.+)$/

function nodeStyle(label: string): CSSProperties {
  const text = label.toLowerCase()
  const base: CSSProperties = {
    borderRadius: 14,
    border: '2px solid #2563eb',
    background: '#eff6ff',
    color: '#0f172a',
    width: Math.max(160, label.length * 10 + 40),
    padding: 10,
    fontSize: 14,
    textAlign: 'center',
  }

  if (text.includes('start') || text.includes('begin')) {
    return { ...base, borderRadius: 999, border: '2px solid #16a34a', background: '#dcfce7' }
  }

  if (text.includes('end') || text.includes('done')) {
    return { ...base, borderRadius: 999, border: '2px solid #c2410c', background: '#ffedd5' }
  }

  if (text.includes('hash') || text.includes('map')) {
    return { ...base, border: '2px dashed #2563eb', background: '#e0e7ff' }
  }

  if (text.includes('database') || text.includes('cylinder') || text.includes('db')) {
    return {
      ...base,
      borderRadius: '100px / 50px',
      border: '2px solid #1d4ed8',
      background: '#dbeafe',
      width: Math.max(200, label.length * 10 + 40),
    }
  }

  if (text.includes('decision') || text.includes('?')) {
    return {
      ...base,
      borderRadius: 4,
      background: '#fef3c7',
      width: Math.max(180, label.length * 10 + 40),
    }
  }

  if (text.includes('process')) {
    return {
      ...base,
      borderRadius: 8,
      background: '#e0f2fe',
    }
  }

  if (text.includes('input') || text.includes('output')) {
    return {
      ...base,
      borderRadius: 8,
      background: '#f0f9ff',
      border: '2px solid #0284c7',
    }
  }

  if (text.includes('cloud')) {
    return {
      ...base,
      borderRadius: '100px',
      background: '#eef2ff',
      border: '2px solid #6366f1',
    }
  }

  return base
}

function parseNodeDefinition(line: string): { id: string; label: string } | null {
  const nodeMatch = line.match(NODE_LINE)
  if (nodeMatch) {
    return { id: nodeMatch[1].trim(), label: nodeMatch[2].trim() }
  }

  const altNodeMatch = line.match(ALT_NODE_LINE)
  if (altNodeMatch) {
    return { id: altNodeMatch[1].trim(), label: altNodeMatch[2].trim() }
  }

  return null
}

function calculateDepths(edges: GraphEdge[], nodes: string[]): Map<string, number> {
  const inbound = new Map<string, Set<string>>()
  const outbound = new Map<string, Set<string>>()

  nodes.forEach((id) => {
    inbound.set(id, new Set())
    outbound.set(id, new Set())
  })

  edges.forEach((edge) => {
    outbound.get(edge.source)?.add(edge.target)
    inbound.get(edge.target)?.add(edge.source)
  })

  const depths = new Map<string, number>()
  const queue: string[] = []

  nodes.forEach((id) => {
    if ((inbound.get(id)?.size ?? 0) === 0) {
      depths.set(id, 0)
      queue.push(id)
    }
  })

  nodes.forEach((id) => {
    if (!depths.has(id)) {
      depths.set(id, 0)
    }
  })

  while (queue.length > 0) {
    const current = queue.shift()!
    const currentDepth = depths.get(current) ?? 0
    outbound.get(current)?.forEach((target) => {
      const nextDepth = Math.max(depths.get(target) ?? 0, currentDepth + 1)
      if (nextDepth !== depths.get(target)) {
        depths.set(target, nextDepth)
        queue.push(target)
      }
    })
  }

  return depths
}

export function parseGraph(input: string): GraphData {
  const nodes: GraphNode[] = []
  const edges: GraphEdge[] = []
  const nodeMap = new Map<string, string>()

  input.split('\n').forEach((rawLine) => {
    const line = rawLine.trim()
    if (!line) return

    const parsedNode = parseNodeDefinition(line)
    if (parsedNode) {
      nodeMap.set(parsedNode.id, parsedNode.label)
      return
    }

    const edgeMatch = line.match(EDGE_LINE)
    if (edgeMatch) {
      const source = edgeMatch[1].trim()
      const target = edgeMatch[2].trim()
      edges.push({
        id: `${source}-${target}`,
        source,
        target,
        animated: true,
        style: { stroke: '#2563eb', strokeWidth: 2 },
      })
    }
  })

  const edgeNodeIds = new Set<string>()
  edges.forEach((edge) => {
    edgeNodeIds.add(edge.source)
    edgeNodeIds.add(edge.target)
  })

  edgeNodeIds.forEach((id) => {
    if (!nodeMap.has(id)) {
      nodeMap.set(id, id)
    }
  })

  const ids = Array.from(nodeMap.keys())
  const depthMap = calculateDepths(edges, ids)
  const rows = new Map<number, string[]>()

  ids.forEach((id) => {
    const depth = depthMap.get(id) ?? 0
    if (!rows.has(depth)) {
      rows.set(depth, [])
    }
    rows.get(depth)!.push(id)
  })

  Array.from(rows.entries()).forEach(([depth, idsInDepth]) => {
    idsInDepth.forEach((id, index) => {
      const label = nodeMap.get(id) ?? id
      nodes.push({
        id,
        type: 'default',
        data: { label },
        draggable: true,
        position: {
          x: index * 240,
          y: depth * 180,
        },
        style: nodeStyle(label),
      })
    })
  })

  return { nodes, edges }
}
