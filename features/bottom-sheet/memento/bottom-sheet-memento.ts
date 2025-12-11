export interface BottomSheetState {
  isOpen: boolean;
  content: string;
  data?: any;
  timestamp: number;
}

export class BottomSheetMemento {
  constructor(private state: BottomSheetState) {}

  getState(): BottomSheetState {
    return { ...this.state };
  }
}

export class BottomSheetOriginator {
  private state: BottomSheetState;

  constructor(initialState?: BottomSheetState) {
    this.state = initialState || {
      isOpen: false,
      content: "",
      data: null,
      timestamp: Date.now(),
    };
  }

  setState(state: Partial<BottomSheetState>) {
    this.state = {
      ...this.state,
      ...state,
      timestamp: Date.now(),
    };
  }

  getState(): BottomSheetState {
    return { ...this.state };
  }

  save(): BottomSheetMemento {
    return new BottomSheetMemento({ ...this.state });
  }

  restore(memento: BottomSheetMemento) {
    this.state = memento.getState();
  }
}

export class BottomSheetCaretaker {
  private mementos: BottomSheetMemento[] = [];
  private currentIndex: number = -1;

  save(memento: BottomSheetMemento) {
    if (this.currentIndex < this.mementos.length - 1) {
      this.mementos = this.mementos.slice(0, this.currentIndex + 1);
    }

    this.mementos.push(memento);
    this.currentIndex++;
  }

  undo(): BottomSheetMemento | null {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      return this.mementos[this.currentIndex];
    }
    return null;
  }

  redo(): BottomSheetMemento | null {
    if (this.currentIndex < this.mementos.length - 1) {
      this.currentIndex++;
      return this.mementos[this.currentIndex];
    }
    return null;
  }

  canUndo(): boolean {
    return this.currentIndex > 0;
  }

  canRedo(): boolean {
    return this.currentIndex < this.mementos.length - 1;
  }

  getCurrentMemento(): BottomSheetMemento | null {
    if (this.currentIndex >= 0 && this.currentIndex < this.mementos.length) {
      return this.mementos[this.currentIndex];
    }
    return null;
  }

  clear() {
    this.mementos = [];
    this.currentIndex = -1;
  }

  getHistory(): BottomSheetMemento[] {
    return [...this.mementos];
  }
}
