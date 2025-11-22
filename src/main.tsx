import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { WagmiProvider, createConfig } from "wagmi";
import { sepolia } from "wagmi/chains";
import { getDefaultConfig, ConnectKitProvider } from "connectkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

// Konfigurasi untuk development
// Catatan: Pastikan MetaMask terhubung ke Sepolia network
// WalletConnect Project ID diperlukan oleh ConnectKit, tapi untuk development
// bisa pakai dummy ID (hanya MetaMask yang akan bekerja)
const config = createConfig(
  getDefaultConfig({
    appName: "JTrace",
    walletConnectProjectId: import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || "00000000000000000000000000000000",
    chains: [sepolia],
  })
);

// Render dengan error handling
const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element not found");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <ConnectKitProvider mode="dark">
          <App />
        </ConnectKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>
);
