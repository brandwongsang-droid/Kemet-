
import React, { ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

// Added explicit React.Component inheritance and made children optional in Props to ensure compatibility and fix 'props' access errors
export class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false
  };

  // Constructor with super(props) ensures the component instance correctly initializes with props
  constructor(props: Props) {
    super(props);
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("KERNEL_PANIC:", error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center h-full w-full bg-red-600 p-8 border-4 border-black text-white">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl font-black italic tracking-tighter uppercase">Kernel_Panic // Subsystem_Failure</h1>
            <div className="mono text-sm bg-black/20 p-4 border border-white/40">
              {this.state.error?.toString()}
              <br/><br/>
              Dumping memory registers... <br/>
              0x42FF00 - Segment Fault <br/>
              Foundry OS attempted to access protected memory in module: {document.title}
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-white text-black font-black uppercase hover:bg-black hover:text-white transition-all border-2 border-black"
            >
              REBOOT_FOUNDRY_OS
            </button>
          </div>
        </div>
      );
    }

    // Standard access to children via this.props in the class component context, now correctly typed
    return this.props.children;
  }
}
