import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";
import { RenderContext } from "../interfaces/RenderContext";

export class RenderLoggerSubscriber implements RenderEventSubscriber {
    update(context: RenderContext): void {
        if (context.event !== 'nodeRendered') return;
        console.log(`[Log] Rendered ${context.type} (${context.description})`);
    }
}
