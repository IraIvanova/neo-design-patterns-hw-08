export interface NodeRenderContext {
    event: 'nodeRendered';
    type: 'Section' | 'Paragraph' | 'List';
    content: string;
    description: string;
    level?: number;
    items?: string[];
    renderTime?: number;
}

export type NodeDetails = Omit<NodeRenderContext, 'event' | 'content' | 'renderTime'>;

export interface RenderCompleteContext {
    event: 'renderComplete';
}

export type RenderContext = NodeRenderContext | RenderCompleteContext;
