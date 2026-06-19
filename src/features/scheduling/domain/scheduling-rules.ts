import { SchedulingContext, SchedulingOperation } from "./context/scheduling-context";

export interface SchedulingRule {
   readonly name: string;
   appliesTo(operation: SchedulingOperation): boolean;
   validate(context: SchedulingContext): void;
}