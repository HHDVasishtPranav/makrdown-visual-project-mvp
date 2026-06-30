import ReactFlow, { Background, Controls } from 'reactflow'
import 'reactflow/dist/style.css'
import type { GraphData } from '../types/graph'

interface GraphRendererProps {
    graph: GraphData
}

export default function GraphRenderer({ graph }: GraphRendererProps) {
    return (
        <div className="graph-panel">
            <h2>Graph</h2>
            <div className="graph-wrapper">
                <ReactFlow
                    nodes={graph.nodes}
                    edges={graph.edges}
                    fitView
                    fitViewOptions={{ padding: 0.2 }}
                    nodesDraggable={true}
                    nodesConnectable={false}
                    attributionPosition="bottom-left"
                    style={{ width: '100%', height: '100%' }}
                >
                    <Controls />
                    <Background gap={12} />
                </ReactFlow>
            </div>
            {graph.nodes.length === 0 && graph.edges.length === 0 && (
                <p style={{ marginTop: '12px', color: '#6b7280' }}>
                    No graph data found in this block.
                </p>
            )}
        </div>
    )
}
