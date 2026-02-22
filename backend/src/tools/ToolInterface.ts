/**
 * ITool specifies the contract for all external integrations.
 * Any new tool (e.g., Google Calendar, Email Parser) must implement this interface
 * to be hot-swapped or registered into the backend system.
 */
export interface ITool {
    /** The unique identifier or name of the tool */
    name: string;

    /** The specific version of the tool integration */
    version: string;

    /** Lifecycle hook: Called when the application starts or the tool is loaded */
    initialize(): Promise<void>;

    /** 
     * Optional periodic hook: Called to sync data (e.g., pulling calendar events 
     * and converting them to Tasks).
     */
    sync?(): Promise<void>;

    /** Lifecycle hook: Called upon application shutdown or manual tool disable */
    shutdown(): Promise<void>;
}

export type ToolConfig = {
    enabled: boolean;
    apiKey?: string;
    [key: string]: any;
};
