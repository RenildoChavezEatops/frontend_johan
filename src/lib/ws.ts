/*
Websocket para conectarnos a django y guardar los mensajes, aunque también se puede hacer mediante HTTP
* */
export class WSDjango {
    private ws: WebSocket | null = null;
    private url: string = process.env.NEXT_PUBLIC_DJANGO_WS || "";
    private onMessageCallback: ((d: any) => void) | null = null;
    private reconnectMs = 3000;
    private onOpenCallback: (() => void) | null = null;

    connect() {
        this.ws = new WebSocket(this.url);
        this.ws.onopen = () => console.log("[DjangoWS] connected");
        this.ws.onmessage = (e) => {
            try {
                const d = JSON.parse(e.data);
                this.onMessageCallback?.(d);
            } catch (err) {
                console.error("[DjangoWS] bad json", err);
            }
        };
        this.ws.onclose = () => setTimeout(() => this.connect(), this.reconnectMs);
        this.ws.onerror = (e) => console.error("[DjangoWS] error", e);
        this.ws.onopen = () => {
            this.onOpenCallback?.();
        };
    }

    onOpen(cb: () => void) {
        this.onOpenCallback = cb;
    }

    onMessage(cb: (d: string) => void) {
        this.onMessageCallback = cb;
    }

    send(data: any) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(data));
        }
    }

    close() {
        this.ws?.close();
    }
}

