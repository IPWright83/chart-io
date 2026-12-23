import { EventReceiver as EventReceiverBase, IEventReceiverBaseProps } from "./EventReceiver";
import { withSVG } from "../../hoc";

export type IEventReceiverProps = Omit<IEventReceiverBaseProps, "layer">;

/**
 * Renders a background layer which is used to capture mouse events for the chart
 */
export const EventReceiver = withSVG<IEventReceiverProps>(EventReceiverBase, "event-receiver");
