import { WsBaseApp } from './ws-base-app.js';

export class WsApp extends WsBaseApp {
  constructor() {
    super({
      name: 'ScoreboardApp',
      version: '1.0.0'
    });
  }

  /**
   * Initialize application data
   * Override parent method to set initial state
   */
  initializeData() {
    this.setState({
      homeScore: 0,
      guestScore: 0,
      timer: 0,
      isTimerRunning: false
    });
  }

  /**
   * Cache DOM elements for later use
   * Override parent method to store element references
   */
  cacheDomElements() {
    this.elements = {
      homeScore: document.getElementById('score-home-el'),
      guestScore: document.getElementById('score-guest-el'),
      homeButtons: {
        1: document.getElementById('btn-home-1'),
        2: document.getElementById('btn-home-2'),
        3: document.getElementById('btn-home-3')
      },
      guestButtons: {
        1: document.getElementById('btn-guest-1'),
        2: document.getElementById('btn-guest-2'),
        3: document.getElementById('btn-guest-3')
      },
      resetScore: document.getElementById('btn-score-reset'),
      resetTimer: document.getElementById('btn-timer-reset'),
      startTimer: document.getElementById('btn-timer-start'),
      timerDisplay: document.querySelector('.timer')
    };
  }

  /**
   * Set up event listeners
   * Override parent method to attach all event handlers
   */
  setupEventListeners() {
    // Home score buttons
    Object.entries(this.elements.homeButtons).forEach(([value, button]) => {
      button?.addEventListener('click', () => {
        console.log("Buton atikladi.")
        this.incrementHomeScore(parseInt(value))
      });
    });

    // Guest score buttons
    Object.entries(this.elements.guestButtons).forEach(([value, button]) => {
      button?.addEventListener('click', () => this.incrementGuestScore(parseInt(value)));
    });

    // Control buttons
    this.elements.resetScore?.addEventListener('click', () => this.resetScores());
    this.elements.resetTimer?.addEventListener('click', () => this.resetTimer());
    this.elements.startTimer?.addEventListener('click', () => this.toggleTimer());
  }

  /**
   * Business logic methods
   */
  incrementHomeScore(points) {
    console.log("Fonskyondayim.")
    const newScore = this.getState('homeScore') + points;
    this.setState({ homeScore: newScore });
    this.updateUI();
  }

  incrementGuestScore(points) {
    const newScore = this.getState('guestScore') + points;
    this.setState({ guestScore: newScore });
    this.updateUI();
  }

  resetScores() {
    this.setState({
      homeScore: 0,
      guestScore: 0
    });
    this.updateUI();
    this.logEvent('Scores reset to zero');
  }

  resetTimer() {
    this.setState({ timer: 0, isTimerRunning: false });
    this.updateTimerDisplay();
    this.clearTimerInterval();
    this.logEvent('Timer reset');
  }

  toggleTimer() {
    const isRunning = this.getState('isTimerRunning');
    if (isRunning) {
      this.stopTimer();
    } else {
      this.startTimer();
    }
  }

  startTimer() {
    this.setState({ isTimerRunning: true });
    this.timerInterval = setInterval(() => {
      const currentTimer = this.getState('timer');
      this.setState({ timer: currentTimer + 1 });
      this.updateTimerDisplay();
    }, 1000);
    this.logEvent('Timer started');
  }

  stopTimer() {
    this.setState({ isTimerRunning: false });
    this.clearTimerInterval();
    this.logEvent('Timer stopped');
  }

  clearTimerInterval() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  /**
   * UI update methods
   */
  updateUI() {
    super.updateUI()
    if (this.elements.homeScore) {
      this.elements.homeScore.textContent = this.getState('homeScore');
    }
    if (this.elements.guestScore) {
      this.elements.guestScore.textContent = this.getState('guestScore');
    }
  }

  updateTimerDisplay() {
    if (this.elements.timerDisplay) {
      const seconds = this.getState('timer');
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      this.elements.timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
  }

  /**
   * Cleanup on destruction
   */
  destroy() {
    this.clearTimerInterval();
    super.destroy();
  }
}

// Initialize app when DOM is ready
// document.addEventListener('DOMContentLoaded', () => {
//   window.app = new WsApp();
// });

export default WsApp;