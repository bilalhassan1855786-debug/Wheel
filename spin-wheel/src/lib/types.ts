export interface WheelOption {
  id: string;
  label: string;
  color: string;
}

export interface SpinResult {
  option: WheelOption;
  timestamp: Date;
}