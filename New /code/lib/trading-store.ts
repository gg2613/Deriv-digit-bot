import { create } from "zustand"

interface TradingState {
  botActive: boolean
  setBotActive: (active: boolean) => void
  soundAlertsEnabled: boolean
  setSoundAlertsEnabled: (enabled: boolean) => void
  totalProfit: number
  setTotalProfit: (profit: number) => void
  derivAccountId: string
  setDerivAccountId: (id: string) => void
  trades: Array<{
    id: string
    amount: number
    direction: "match" | "nomatch"
    result: "win" | "loss"
    timestamp: number
  }>
  addTrade: (trade: any) => void
}

export const useTradingStore = create<TradingState>((set) => ({
  botActive: false,
  setBotActive: (active) => set({ botActive: active }),
  soundAlertsEnabled: false,
  setSoundAlertsEnabled: (enabled) => set({ soundAlertsEnabled: enabled }),
  totalProfit: 0,
  setTotalProfit: (profit) => set({ totalProfit: profit }),
  derivAccountId: "",
  setDerivAccountId: (id) => set({ derivAccountId: id }),
  trades: [],
  addTrade: (trade) => set((state) => ({ trades: [...state.trades, trade] })),
}))
