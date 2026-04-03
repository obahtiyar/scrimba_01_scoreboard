/**
 * WsBaseApp - Foundation class for web applications
 * Provides core functionality for state management, lifecycle hooks, and event handling
 */
export class WsBaseApp {
  constructor(config = {}) {
    this.config = {
      name: 'WsApp',
      version: '1.0.0',
      debug: false,
      ...config
    };
    
    this.state = {};
    this.elements = {};
    this.eventListeners = [];
    this.timerIntervals = [];
    
    this._bindAllMethods();
    this._initialize();
  }

  /**
   * Bind all class methods to maintain 'this' context
   * Called automatically in constructor
   */
  _bindAllMethods() {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(this));
    methods.forEach(method => {
      if (method !== 'constructor' && typeof this[method] === 'function') {
        this[method] = this[method].bind(this);
      }
    });
  }

  /**
   * Initialize the application
   * Calls lifecycle hooks in correct order
   */
  _initialize() {
    this.onBeforeInit();
    this.initializeData();
    this.cacheDomElements();
    this.setupEventListeners();
    this.onAfterInit();
    this.log('Application initialized');
  }

  /**
   * Lifecycle hook - Called before initialization
   * Override to add pre-init logic
   */
  onBeforeInit() {
    // Example: this.showLoader();
  }

  /**
   * Lifecycle hook - Called after initialization
   * Override to add post-init logic
   */
  onAfterInit() {
    // Example: this.hideLoader();
  }

  /**
   * Initialize application data structure
   * Override to set initial state
   * @example
   * initializeData() {
   *   this.setState({
   *     users: [],
   *     isLoading: false
   *   });
   * }
   */
  initializeData() {
    // Override in child class
  }

  /**
   * Cache DOM elements for performance
   * Override to store element references
   * @example
   * cacheDomElements() {
   *   this.elements = {
   *     button: document.getElementById('submit-btn'),
   *     form: document.querySelector('.main-form')
   *   };
   * }
   */
  cacheDomElements() {
    // Override in child class
  }

  /**
   * Set up event listeners
   * Override to attach event handlers
   * @example
   * setupEventListeners() {
   *   this.elements.button.addEventListener('click', this.handleClick);
   * }
   */
  setupEventListeners() {
    // Override in child class
  }

  /**
   * State Management
   */
  
  /**
   * Get current state value
   * @param {string} key - State key to retrieve
   * @returns {any} State value
   */
  getState(key) {
    return key ? this.state[key] : this.state;
  }

  /**
   * Update state and trigger subscribers
   * @param {object} newState - Partial state object to update
   */
  setState(newState) {
    const oldState = { ...this.state };
    this.state = { ...this.state, ...newState };
    this.onStateChange(newState, oldState);
  }

  /**
   * Lifecycle hook - Called when state changes
   * @param {object} newState - Updated state values
   * @param {object} oldState - Previous state values
   */
  onStateChange(newState, oldState) {
    // Override in child class for reactive updates
  }

  /**
   * Event Management
   */

  /**
   * Add event listener with automatic cleanup tracking
   * @param {HTMLElement} element - DOM element
   * @param {string} event - Event type
   * @param {Function} handler - Event handler
   */
  addEventListener(element, event, handler) {
    if (!element) return;
    
    const boundHandler = handler.bind(this);
    element.addEventListener(event, boundHandler);
    
    this.eventListeners.push({
      element,
      event,
      handler: boundHandler
    });
  }

  /**
   * Timer Management
   */

  /**
   * Set interval with automatic cleanup tracking
   * @param {Function} callback - Function to execute
   * @param {number} delay - Delay in milliseconds
   * @returns {number} Interval ID
   */
  setInterval(callback, delay) {
    const id = setInterval(callback.bind(this), delay);
    this.timerIntervals.push(id);
    return id;
  }

  // manual clere etmek icin.
  clearInterval(id) {
    clearInterval(id);
    // ID'yi array'den de temizle
    this.timerIntervals = this.timerIntervals.filter(i => i !== id);
  }

  /**
   * Clear all tracked intervals
   */
  clearAllIntervals() {
    this.timerIntervals.forEach(id => clearInterval(id));
    this.timerIntervals = [];
  }

  /**
   * Utility Methods
   */

  /**
   * Log messages with app context
   * @param {string} message - Message to log
   * @param {string} level - Log level (info, warn, error)
   */
  log(message, level = 'info') {
    if (!this.config.debug && level === 'info') return;
    
    const prefix = `[${this.config.name} v${this.config.version}]`;
    const logMethod = console[level] || console.log;
    logMethod(`${prefix} ${message}`);
  }

  /**
   * Log application events
   * @param {string} event - Event description
   * @param {object} data - Optional event data
   */
  logEvent(event, data = null) {
    this.log(`Event: ${event}${data ? ` - ${JSON.stringify(data)}` : ''}`);
  }

  /**
   * Clean up resources
   * Call when destroying the application
   */
  destroy() {
    // Remove all event listeners
    this.eventListeners.forEach(({ element, event, handler }) => {
      element?.removeEventListener(event, handler);
    });
    
    // Clear all intervals
    this.clearAllIntervals();
    
    this.log('Application destroyed');
  }
}

export default WsBaseApp;