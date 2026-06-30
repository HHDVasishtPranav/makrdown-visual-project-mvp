import type { Edge, Node } from 'reactflow'

export type GraphNode = Node
export type GraphEdge = Edge

export interface GraphData {
  nodes: GraphNode[]
  edges: GraphEdge[]
}
