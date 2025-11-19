export class WSNode {
    private static instance: WSNode | null = null;

    private url: string;
    private socket: WebSocket | null = null;

    private onOpenCallbacks: (() => void)[] = [];
    private onMessageCallbacks: ((data: any) => void)[] = [];

    private constructor() {
        this.url = process.env.NEXT_PUBLIC_NODE_WS || "";
    }

    public static getInstance(): WSNode {
        if (!WSNode.instance) {
            WSNode.instance = new WSNode();
            WSNode.instance.connect();
        }
        return WSNode.instance;
    }

    private connect() {
        this.socket = new WebSocket(this.url);

        this.socket.onopen = () => {
            this.onOpenCallbacks.forEach(cb => cb());
        };

        this.socket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                this.onMessageCallbacks.forEach(cb => cb(data));
            } catch (e) {
                console.error("WS parse error:", e);
            }
        };

        this.socket.onclose = () => {
            console.warn("[WSNode] Desconectado");
        };
    }

    onOpen(cb: () => void) {
        this.onOpenCallbacks.push(cb);
    }

    onMessage(cb: (data: any) => void) {
        this.onMessageCallbacks.push(cb);
    }

    send(data: any) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify(data));
        } else {
            console.warn("WS no está listo, esperando...");
        }
    }

    isConnected() {
        return this.socket && this.socket.readyState === WebSocket.OPEN;
    }
}
