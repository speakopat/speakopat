"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/react/cjs/react.production.js
var require_react_production = __commonJS({
  "node_modules/react/cjs/react.production.js"(exports2) {
    "use strict";
    var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element");
    var REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal");
    var REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
    var REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode");
    var REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler");
    var REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer");
    var REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context");
    var REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref");
    var REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense");
    var REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo");
    var REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
    var REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity");
    var REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for("react.view_transition");
    var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
    function getIteratorFn(maybeIterable) {
      if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
      maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
      return "function" === typeof maybeIterable ? maybeIterable : null;
    }
    var ReactNoopUpdateQueue = {
      isMounted: function() {
        return false;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    };
    var assign = Object.assign;
    var emptyObject = {};
    function Component(props, context, updater) {
      this.props = props;
      this.context = context;
      this.refs = emptyObject;
      this.updater = updater || ReactNoopUpdateQueue;
    }
    Component.prototype.isReactComponent = {};
    Component.prototype.setState = function(partialState, callback) {
      if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, partialState, callback, "setState");
    };
    Component.prototype.forceUpdate = function(callback) {
      this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
    };
    function ComponentDummy() {
    }
    ComponentDummy.prototype = Component.prototype;
    function PureComponent(props, context, updater) {
      this.props = props;
      this.context = context;
      this.refs = emptyObject;
      this.updater = updater || ReactNoopUpdateQueue;
    }
    var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
    pureComponentPrototype.constructor = PureComponent;
    assign(pureComponentPrototype, Component.prototype);
    pureComponentPrototype.isPureReactComponent = true;
    var isArrayImpl = Array.isArray;
    function noop() {
    }
    var ReactSharedInternals = { H: null, A: null, T: null, S: null };
    var hasOwnProperty = Object.prototype.hasOwnProperty;
    function ReactElement(type, key, props) {
      var refProp = props.ref;
      return {
        $$typeof: REACT_ELEMENT_TYPE,
        type,
        key,
        ref: void 0 !== refProp ? refProp : null,
        props
      };
    }
    function cloneAndReplaceKey(oldElement, newKey) {
      return ReactElement(oldElement.type, newKey, oldElement.props);
    }
    function isValidElement(object) {
      return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    function escape(key) {
      var escaperLookup = { "=": "=0", ":": "=2" };
      return "$" + key.replace(/[=:]/g, function(match) {
        return escaperLookup[match];
      });
    }
    var userProvidedKeyEscapeRegex = /\/+/g;
    function getElementKey(element, index) {
      return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
    }
    function resolveThenable(thenable) {
      switch (thenable.status) {
        case "fulfilled":
          return thenable.value;
        case "rejected":
          throw thenable.reason;
        default:
          switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
            function(fulfilledValue) {
              "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
            },
            function(error) {
              "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
            }
          )), thenable.status) {
            case "fulfilled":
              return thenable.value;
            case "rejected":
              throw thenable.reason;
          }
      }
      throw thenable;
    }
    function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
      var type = typeof children;
      if ("undefined" === type || "boolean" === type) children = null;
      var invokeCallback = false;
      if (null === children) invokeCallback = true;
      else
        switch (type) {
          case "bigint":
          case "string":
          case "number":
            invokeCallback = true;
            break;
          case "object":
            switch (children.$$typeof) {
              case REACT_ELEMENT_TYPE:
              case REACT_PORTAL_TYPE:
                invokeCallback = true;
                break;
              case REACT_LAZY_TYPE:
                return invokeCallback = children._init, mapIntoArray(
                  invokeCallback(children._payload),
                  array,
                  escapedPrefix,
                  nameSoFar,
                  callback
                );
            }
        }
      if (invokeCallback)
        return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
          return c;
        })) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(
          callback,
          escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(
            userProvidedKeyEscapeRegex,
            "$&/"
          ) + "/") + invokeCallback
        )), array.push(callback)), 1;
      invokeCallback = 0;
      var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
      if (isArrayImpl(children))
        for (var i = 0; i < children.length; i++)
          nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
            nameSoFar,
            array,
            escapedPrefix,
            type,
            callback
          );
      else if (i = getIteratorFn(children), "function" === typeof i)
        for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
          nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
            nameSoFar,
            array,
            escapedPrefix,
            type,
            callback
          );
      else if ("object" === type) {
        if ("function" === typeof children.then)
          return mapIntoArray(
            resolveThenable(children),
            array,
            escapedPrefix,
            nameSoFar,
            callback
          );
        array = String(children);
        throw Error(
          "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
        );
      }
      return invokeCallback;
    }
    function mapChildren(children, func, context) {
      if (null == children) return children;
      var result = [], count = 0;
      mapIntoArray(children, result, "", "", function(child) {
        return func.call(context, child, count++);
      });
      return result;
    }
    function lazyInitializer(payload) {
      if (-1 === payload._status) {
        var ctor = payload._result, thenable = ctor();
        thenable.then(
          function(moduleObject) {
            if (0 === payload._status || -1 === payload._status)
              payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
          },
          function(error) {
            if (0 === payload._status || -1 === payload._status)
              payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
          }
        );
        -1 === payload._status && (payload._status = 0, payload._result = thenable);
      }
      if (1 === payload._status) return payload._result.default;
      throw payload._result;
    }
    var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
      if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
        var event = new window.ErrorEvent("error", {
          bubbles: true,
          cancelable: true,
          message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
          error
        });
        if (!window.dispatchEvent(event)) return;
      } else if ("object" === typeof process && "function" === typeof process.emit) {
        process.emit("uncaughtException", error);
        return;
      }
      console.error(error);
    };
    function startTransition(scope) {
      var prevTransition = ReactSharedInternals.T, currentTransition = {};
      currentTransition.types = null !== prevTransition ? prevTransition.types : null;
      ReactSharedInternals.T = currentTransition;
      try {
        var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
        null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
        "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
      } catch (error) {
        reportGlobalError(error);
      } finally {
        null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
      }
    }
    function addTransitionType(type) {
      var transition = ReactSharedInternals.T;
      if (null !== transition) {
        var transitionTypes = transition.types;
        null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
      } else startTransition(addTransitionType.bind(null, type));
    }
    var Children = {
      map: mapChildren,
      forEach: function(children, forEachFunc, forEachContext) {
        mapChildren(
          children,
          function() {
            forEachFunc.apply(this, arguments);
          },
          forEachContext
        );
      },
      count: function(children) {
        var n = 0;
        mapChildren(children, function() {
          n++;
        });
        return n;
      },
      toArray: function(children) {
        return mapChildren(children, function(child) {
          return child;
        }) || [];
      },
      only: function(children) {
        if (!isValidElement(children))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return children;
      }
    };
    exports2.Activity = REACT_ACTIVITY_TYPE;
    exports2.Children = Children;
    exports2.Component = Component;
    exports2.Fragment = REACT_FRAGMENT_TYPE;
    exports2.Profiler = REACT_PROFILER_TYPE;
    exports2.PureComponent = PureComponent;
    exports2.StrictMode = REACT_STRICT_MODE_TYPE;
    exports2.Suspense = REACT_SUSPENSE_TYPE;
    exports2.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
    exports2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
    exports2.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(size) {
        return ReactSharedInternals.H.useMemoCache(size);
      }
    };
    exports2.addTransitionType = addTransitionType;
    exports2.cache = function(fn) {
      return function() {
        return fn.apply(null, arguments);
      };
    };
    exports2.cacheSignal = function() {
      return null;
    };
    exports2.cloneElement = function(element, config, children) {
      if (null === element || void 0 === element)
        throw Error(
          "The argument must be a React element, but you passed " + element + "."
        );
      var props = assign({}, element.props), key = element.key;
      if (null != config)
        for (propName in void 0 !== config.key && (key = "" + config.key), config)
          !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
      var propName = arguments.length - 2;
      if (1 === propName) props.children = children;
      else if (1 < propName) {
        for (var childArray = Array(propName), i = 0; i < propName; i++)
          childArray[i] = arguments[i + 2];
        props.children = childArray;
      }
      return ReactElement(element.type, key, props);
    };
    exports2.createContext = function(defaultValue) {
      defaultValue = {
        $$typeof: REACT_CONTEXT_TYPE,
        _currentValue: defaultValue,
        _currentValue2: defaultValue,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      };
      defaultValue.Provider = defaultValue;
      defaultValue.Consumer = {
        $$typeof: REACT_CONSUMER_TYPE,
        _context: defaultValue
      };
      return defaultValue;
    };
    exports2.createElement = function(type, config, children) {
      var propName, props = {}, key = null;
      if (null != config)
        for (propName in void 0 !== config.key && (key = "" + config.key), config)
          hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
      var childrenLength = arguments.length - 2;
      if (1 === childrenLength) props.children = children;
      else if (1 < childrenLength) {
        for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++)
          childArray[i] = arguments[i + 2];
        props.children = childArray;
      }
      if (type && type.defaultProps)
        for (propName in childrenLength = type.defaultProps, childrenLength)
          void 0 === props[propName] && (props[propName] = childrenLength[propName]);
      return ReactElement(type, key, props);
    };
    exports2.createRef = function() {
      return { current: null };
    };
    exports2.forwardRef = function(render) {
      return { $$typeof: REACT_FORWARD_REF_TYPE, render };
    };
    exports2.isValidElement = isValidElement;
    exports2.lazy = function(ctor) {
      return {
        $$typeof: REACT_LAZY_TYPE,
        _payload: { _status: -1, _result: ctor },
        _init: lazyInitializer
      };
    };
    exports2.memo = function(type, compare) {
      return {
        $$typeof: REACT_MEMO_TYPE,
        type,
        compare: void 0 === compare ? null : compare
      };
    };
    exports2.startTransition = startTransition;
    exports2.unstable_useCacheRefresh = function() {
      return ReactSharedInternals.H.useCacheRefresh();
    };
    exports2.use = function(usable) {
      return ReactSharedInternals.H.use(usable);
    };
    exports2.useActionState = function(action, initialState2, permalink) {
      return ReactSharedInternals.H.useActionState(action, initialState2, permalink);
    };
    exports2.useCallback = function(callback, deps) {
      return ReactSharedInternals.H.useCallback(callback, deps);
    };
    exports2.useContext = function(Context) {
      return ReactSharedInternals.H.useContext(Context);
    };
    exports2.useDebugValue = function() {
    };
    exports2.useDeferredValue = function(value, initialValue) {
      return ReactSharedInternals.H.useDeferredValue(value, initialValue);
    };
    exports2.useEffect = function(create, deps) {
      return ReactSharedInternals.H.useEffect(create, deps);
    };
    exports2.useEffectEvent = function(callback) {
      return ReactSharedInternals.H.useEffectEvent(callback);
    };
    exports2.useId = function() {
      return ReactSharedInternals.H.useId();
    };
    exports2.useImperativeHandle = function(ref, create, deps) {
      return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
    };
    exports2.useInsertionEffect = function(create, deps) {
      return ReactSharedInternals.H.useInsertionEffect(create, deps);
    };
    exports2.useLayoutEffect = function(create, deps) {
      return ReactSharedInternals.H.useLayoutEffect(create, deps);
    };
    exports2.useMemo = function(create, deps) {
      return ReactSharedInternals.H.useMemo(create, deps);
    };
    exports2.useOptimistic = function(passthrough, reducer) {
      return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
    };
    exports2.useReducer = function(reducer, initialArg, init) {
      return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
    };
    exports2.useRef = function(initialValue) {
      return ReactSharedInternals.H.useRef(initialValue);
    };
    exports2.useState = function(initialState2) {
      return ReactSharedInternals.H.useState(initialState2);
    };
    exports2.useSyncExternalStore = function(subscribe2, getSnapshot, getServerSnapshot) {
      return ReactSharedInternals.H.useSyncExternalStore(
        subscribe2,
        getSnapshot,
        getServerSnapshot
      );
    };
    exports2.useTransition = function() {
      return ReactSharedInternals.H.useTransition();
    };
    exports2.version = "19.3.1";
  }
});

// node_modules/react/cjs/react.development.js
var require_react_development = __commonJS({
  "node_modules/react/cjs/react.development.js"(exports2, module2) {
    "use strict";
    "production" !== process.env.NODE_ENV && (function() {
      function defineDeprecationWarning(methodName, info) {
        Object.defineProperty(Component.prototype, methodName, {
          get: function() {
            console.warn(
              "%s(...) is deprecated in plain JavaScript React classes. %s",
              info[0],
              info[1]
            );
          }
        });
      }
      function getIteratorFn(maybeIterable) {
        if (null === maybeIterable || "object" !== typeof maybeIterable)
          return null;
        maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
        return "function" === typeof maybeIterable ? maybeIterable : null;
      }
      function warnNoop(publicInstance, callerName) {
        publicInstance = (publicInstance = publicInstance.constructor) && (publicInstance.displayName || publicInstance.name) || "ReactClass";
        var warningKey = publicInstance + "." + callerName;
        didWarnStateUpdateForUnmountedComponent[warningKey] || (console.error(
          "Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",
          callerName,
          publicInstance
        ), didWarnStateUpdateForUnmountedComponent[warningKey] = true);
      }
      function Component(props, context, updater) {
        this.props = props;
        this.context = context;
        this.refs = emptyObject;
        this.updater = updater || ReactNoopUpdateQueue;
      }
      function ComponentDummy() {
      }
      function PureComponent(props, context, updater) {
        this.props = props;
        this.context = context;
        this.refs = emptyObject;
        this.updater = updater || ReactNoopUpdateQueue;
      }
      function noop() {
      }
      function testStringCoercion(value) {
        return "" + value;
      }
      function checkKeyStringCoercion(value) {
        try {
          testStringCoercion(value);
          var JSCompiler_inline_result = false;
        } catch (e) {
          JSCompiler_inline_result = true;
        }
        if (JSCompiler_inline_result) {
          JSCompiler_inline_result = console;
          var JSCompiler_temp_const = JSCompiler_inline_result.error;
          var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
          JSCompiler_temp_const.call(
            JSCompiler_inline_result,
            "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
            JSCompiler_inline_result$jscomp$0
          );
          return testStringCoercion(value);
        }
      }
      function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type)
          return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch (type) {
          case REACT_FRAGMENT_TYPE:
            return "Fragment";
          case REACT_PROFILER_TYPE:
            return "Profiler";
          case REACT_STRICT_MODE_TYPE:
            return "StrictMode";
          case REACT_SUSPENSE_TYPE:
            return "Suspense";
          case REACT_SUSPENSE_LIST_TYPE:
            return "SuspenseList";
          case REACT_ACTIVITY_TYPE:
            return "Activity";
          case REACT_VIEW_TRANSITION_TYPE:
            return "ViewTransition";
        }
        if ("object" === typeof type)
          switch ("number" === typeof type.tag && console.error(
            "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
          ), type.$$typeof) {
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_CONTEXT_TYPE:
              return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
              return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
              var innerType = type.render;
              type = type.displayName;
              type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
              return type;
            case REACT_MEMO_TYPE:
              return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
              innerType = type._payload;
              type = type._init;
              try {
                return getComponentNameFromType(type(innerType));
              } catch (x) {
              }
          }
        return null;
      }
      function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE)
          return "<...>";
        try {
          var name = getComponentNameFromType(type);
          return name ? "<" + name + ">" : "<...>";
        } catch (x) {
          return "<...>";
        }
      }
      function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
      }
      function UnknownOwner() {
        return Error("react-stack-top-frame");
      }
      function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
          var getter = Object.getOwnPropertyDescriptor(config, "key").get;
          if (getter && getter.isReactWarning) return false;
        }
        return void 0 !== config.key;
      }
      function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
          specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error(
            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
            displayName
          ));
        }
        warnAboutAccessingKey.isReactWarning = true;
        Object.defineProperty(props, "key", {
          get: warnAboutAccessingKey,
          configurable: true
        });
      }
      function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error(
          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
        ));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
      }
      function ReactElement(type, key, props, owner2, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
          $$typeof: REACT_ELEMENT_TYPE,
          type,
          key,
          props,
          _owner: owner2
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
          enumerable: false,
          get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: null
        });
        Object.defineProperty(type, "_debugStack", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
      }
      function cloneAndReplaceKey(oldElement, newKey) {
        newKey = ReactElement(
          oldElement.type,
          newKey,
          oldElement.props,
          oldElement._owner,
          oldElement._debugStack,
          oldElement._debugTask
        );
        oldElement._store && (newKey._store.validated = oldElement._store.validated);
        return newKey;
      }
      function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
      }
      function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
      }
      function escape(key) {
        var escaperLookup = { "=": "=0", ":": "=2" };
        return "$" + key.replace(/[=:]/g, function(match) {
          return escaperLookup[match];
        });
      }
      function getElementKey(element, index) {
        return "object" === typeof element && null !== element && null != element.key ? (checkKeyStringCoercion(element.key), escape("" + element.key)) : index.toString(36);
      }
      function resolveThenable(thenable) {
        switch (thenable.status) {
          case "fulfilled":
            return thenable.value;
          case "rejected":
            throw thenable.reason;
          default:
            switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
              function(fulfilledValue) {
                "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
              },
              function(error) {
                "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
              }
            )), thenable.status) {
              case "fulfilled":
                return thenable.value;
              case "rejected":
                throw thenable.reason;
            }
        }
        throw thenable;
      }
      function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
        var type = typeof children;
        if ("undefined" === type || "boolean" === type) children = null;
        var invokeCallback = false;
        if (null === children) invokeCallback = true;
        else
          switch (type) {
            case "bigint":
            case "string":
            case "number":
              invokeCallback = true;
              break;
            case "object":
              switch (children.$$typeof) {
                case REACT_ELEMENT_TYPE:
                case REACT_PORTAL_TYPE:
                  invokeCallback = true;
                  break;
                case REACT_LAZY_TYPE:
                  return invokeCallback = children._init, mapIntoArray(
                    invokeCallback(children._payload),
                    array,
                    escapedPrefix,
                    nameSoFar,
                    callback
                  );
              }
          }
        if (invokeCallback) {
          invokeCallback = children;
          callback = callback(invokeCallback);
          var childKey = "" === nameSoFar ? "." + getElementKey(invokeCallback, 0) : nameSoFar;
          isArrayImpl(callback) ? (escapedPrefix = "", null != childKey && (escapedPrefix = childKey.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
            return c;
          })) : null != callback && (isValidElement(callback) && (null != callback.key && (invokeCallback && invokeCallback.key === callback.key || checkKeyStringCoercion(callback.key)), escapedPrefix = cloneAndReplaceKey(
            callback,
            escapedPrefix + (null == callback.key || invokeCallback && invokeCallback.key === callback.key ? "" : ("" + callback.key).replace(
              userProvidedKeyEscapeRegex,
              "$&/"
            ) + "/") + childKey
          ), "" !== nameSoFar && null != invokeCallback && isValidElement(invokeCallback) && null == invokeCallback.key && invokeCallback._store && !invokeCallback._store.validated && (escapedPrefix._store.validated = 2), callback = escapedPrefix), array.push(callback));
          return 1;
        }
        invokeCallback = 0;
        childKey = "" === nameSoFar ? "." : nameSoFar + ":";
        if (isArrayImpl(children))
          for (var i = 0; i < children.length; i++)
            nameSoFar = children[i], type = childKey + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
              nameSoFar,
              array,
              escapedPrefix,
              type,
              callback
            );
        else if (i = getIteratorFn(children), "function" === typeof i)
          for (i === children.entries && (didWarnAboutMaps || console.warn(
            "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
          ), didWarnAboutMaps = true), children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
            nameSoFar = nameSoFar.value, type = childKey + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
              nameSoFar,
              array,
              escapedPrefix,
              type,
              callback
            );
        else if ("object" === type) {
          if ("function" === typeof children.then)
            return mapIntoArray(
              resolveThenable(children),
              array,
              escapedPrefix,
              nameSoFar,
              callback
            );
          array = String(children);
          throw Error(
            "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
          );
        }
        return invokeCallback;
      }
      function mapChildren(children, func, context) {
        if (null == children) return children;
        var result = [], count = 0;
        mapIntoArray(children, result, "", "", function(child) {
          return func.call(context, child, count++);
        });
        return result;
      }
      function lazyInitializer(payload) {
        if (-1 === payload._status) {
          var resolveDebugValue = null, rejectDebugValue = null, ioInfo = payload._ioInfo;
          null != ioInfo && (ioInfo.start = ioInfo.end = performance.now(), ioInfo.value = new Promise(function(resolve, reject) {
            resolveDebugValue = resolve;
            rejectDebugValue = reject;
          }));
          ioInfo = payload._result;
          var thenable = ioInfo();
          thenable.then(
            function(moduleObject) {
              if (0 === payload._status || -1 === payload._status) {
                payload._status = 1;
                payload._result = moduleObject;
                var _ioInfo = payload._ioInfo;
                if (null != _ioInfo) {
                  _ioInfo.end = performance.now();
                  var debugValue = null == moduleObject ? void 0 : moduleObject.default;
                  resolveDebugValue(debugValue);
                  _ioInfo.value.status = "fulfilled";
                  _ioInfo.value.value = debugValue;
                }
                void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
              }
            },
            function(error) {
              if (0 === payload._status || -1 === payload._status) {
                payload._status = 2;
                payload._result = error;
                var _ioInfo2 = payload._ioInfo;
                null != _ioInfo2 && (_ioInfo2.end = performance.now(), _ioInfo2.value.then(noop, noop), rejectDebugValue(error), _ioInfo2.value.status = "rejected", _ioInfo2.value.reason = error);
                void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
              }
            }
          );
          ioInfo = payload._ioInfo;
          if (null != ioInfo) {
            var displayName = thenable.displayName;
            "string" === typeof displayName && (ioInfo.name = displayName);
          }
          -1 === payload._status && (payload._status = 0, payload._result = thenable);
        }
        if (1 === payload._status)
          return ioInfo = payload._result, void 0 === ioInfo && console.error(
            "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?",
            ioInfo
          ), "default" in ioInfo || console.error(
            "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))",
            ioInfo
          ), ioInfo.default;
        throw payload._result;
      }
      function resolveDispatcher() {
        var dispatcher = ReactSharedInternals.H;
        null === dispatcher && console.error(
          "Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."
        );
        return dispatcher;
      }
      function releaseAsyncTransition() {
        ReactSharedInternals.asyncTransitions--;
      }
      function startTransition(scope) {
        var prevTransition = ReactSharedInternals.T, currentTransition = {};
        currentTransition.types = null !== prevTransition ? prevTransition.types : null;
        currentTransition._updatedFibers = /* @__PURE__ */ new Set();
        ReactSharedInternals.T = currentTransition;
        try {
          var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
          null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
          "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && (ReactSharedInternals.asyncTransitions++, returnValue.then(releaseAsyncTransition, releaseAsyncTransition), returnValue.then(noop, reportGlobalError));
        } catch (error) {
          reportGlobalError(error);
        } finally {
          null === prevTransition && currentTransition._updatedFibers && (scope = currentTransition._updatedFibers.size, currentTransition._updatedFibers.clear(), 10 < scope && console.warn(
            "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
          )), null !== prevTransition && null !== currentTransition.types && (null !== prevTransition.types && prevTransition.types !== currentTransition.types && console.error(
            "We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."
          ), prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
        }
      }
      function addTransitionType(type) {
        var transition = ReactSharedInternals.T;
        if (null !== transition) {
          var transitionTypes = transition.types;
          null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
        } else
          0 === ReactSharedInternals.asyncTransitions && console.error(
            "addTransitionType can only be called inside a `startTransition()` callback. It must be associated with a specific Transition."
          ), startTransition(addTransitionType.bind(null, type));
      }
      function enqueueTask(task) {
        if (null === enqueueTaskImpl)
          try {
            var requireString = ("require" + Math.random()).slice(0, 7);
            enqueueTaskImpl = (module2 && module2[requireString]).call(
              module2,
              "timers"
            ).setImmediate;
          } catch (_err) {
            enqueueTaskImpl = function(callback) {
              false === didWarnAboutMessageChannel && (didWarnAboutMessageChannel = true, "undefined" === typeof MessageChannel && console.error(
                "This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."
              ));
              var channel = new MessageChannel();
              channel.port1.onmessage = callback;
              channel.port2.postMessage(void 0);
            };
          }
        return enqueueTaskImpl(task);
      }
      function aggregateErrors(errors) {
        return 1 < errors.length && "function" === typeof AggregateError ? new AggregateError(errors) : errors[0];
      }
      function popActScope(prevActQueue, prevActScopeDepth) {
        prevActScopeDepth !== actScopeDepth - 1 && console.error(
          "You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "
        );
        actScopeDepth = prevActScopeDepth;
      }
      function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
        var queue = ReactSharedInternals.actQueue;
        if (null !== queue)
          if (0 !== queue.length)
            try {
              flushActQueue(queue);
              enqueueTask(function() {
                return recursivelyFlushAsyncActWork(returnValue, resolve, reject);
              });
              return;
            } catch (error) {
              ReactSharedInternals.thrownErrors.push(error);
            }
          else ReactSharedInternals.actQueue = null;
        0 < ReactSharedInternals.thrownErrors.length ? (queue = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(queue)) : resolve(returnValue);
      }
      function flushActQueue(queue) {
        if (!isFlushing) {
          isFlushing = true;
          var i = 0;
          try {
            for (; i < queue.length; i++) {
              var callback = queue[i];
              do {
                ReactSharedInternals.didUsePromise = false;
                var continuation = callback(false);
                if (null !== continuation) {
                  if (ReactSharedInternals.didUsePromise) {
                    queue[i] = callback;
                    queue.splice(0, i);
                    return;
                  }
                  callback = continuation;
                } else break;
              } while (1);
            }
            queue.length = 0;
          } catch (error) {
            queue.splice(0, i + 1), ReactSharedInternals.thrownErrors.push(error);
          } finally {
            isFlushing = false;
          }
        }
      }
      "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
      var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for("react.view_transition"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator, didWarnStateUpdateForUnmountedComponent = {}, ReactNoopUpdateQueue = {
        isMounted: function() {
          return false;
        },
        enqueueForceUpdate: function(publicInstance) {
          warnNoop(publicInstance, "forceUpdate");
        },
        enqueueReplaceState: function(publicInstance) {
          warnNoop(publicInstance, "replaceState");
        },
        enqueueSetState: function(publicInstance) {
          warnNoop(publicInstance, "setState");
        }
      }, assign = Object.assign, emptyObject = {};
      Object.freeze(emptyObject);
      Component.prototype.isReactComponent = {};
      Component.prototype.setState = function(partialState, callback) {
        if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables."
          );
        this.updater.enqueueSetState(this, partialState, callback, "setState");
      };
      Component.prototype.forceUpdate = function(callback) {
        this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
      };
      var deprecatedAPIs = {
        isMounted: [
          "isMounted",
          "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."
        ],
        replaceState: [
          "replaceState",
          "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."
        ]
      };
      for (fnName in deprecatedAPIs)
        deprecatedAPIs.hasOwnProperty(fnName) && defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
      ComponentDummy.prototype = Component.prototype;
      deprecatedAPIs = PureComponent.prototype = new ComponentDummy();
      deprecatedAPIs.constructor = PureComponent;
      assign(deprecatedAPIs, Component.prototype);
      deprecatedAPIs.isPureReactComponent = true;
      var isArrayImpl = Array.isArray, REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference"), ReactSharedInternals = {
        H: null,
        A: null,
        T: null,
        S: null,
        actQueue: null,
        asyncTransitions: 0,
        isBatchingLegacy: false,
        didScheduleLegacyUpdate: false,
        didUsePromise: false,
        thrownErrors: [],
        getCurrentStack: null,
        recentlyCreatedOwnerStacks: 0
      }, hasOwnProperty = Object.prototype.hasOwnProperty, createTask = console.createTask ? console.createTask : function() {
        return null;
      };
      deprecatedAPIs = {
        react_stack_bottom_frame: function(callStackForError) {
          return callStackForError();
        }
      };
      var specialPropKeyWarningShown, didWarnAboutOldJSXRuntime;
      var didWarnAboutElementRef = {};
      var unknownOwnerDebugStack = deprecatedAPIs.react_stack_bottom_frame.bind(
        deprecatedAPIs,
        UnknownOwner
      )();
      var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
      var didWarnAboutMaps = false, userProvidedKeyEscapeRegex = /\/+/g, reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
        if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
          var event = new window.ErrorEvent("error", {
            bubbles: true,
            cancelable: true,
            message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
            error
          });
          if (!window.dispatchEvent(event)) return;
        } else if ("object" === typeof process && "function" === typeof process.emit) {
          process.emit("uncaughtException", error);
          return;
        }
        console.error(error);
      }, didWarnAboutMessageChannel = false, enqueueTaskImpl = null, actScopeDepth = 0, didWarnNoAwaitAct = false, isFlushing = false, queueSeveralMicrotasks = "function" === typeof queueMicrotask ? function(callback) {
        queueMicrotask(function() {
          return queueMicrotask(callback);
        });
      } : enqueueTask;
      deprecatedAPIs = Object.freeze({
        __proto__: null,
        c: function(size) {
          return resolveDispatcher().useMemoCache(size);
        }
      });
      var fnName = {
        map: mapChildren,
        forEach: function(children, forEachFunc, forEachContext) {
          mapChildren(
            children,
            function() {
              forEachFunc.apply(this, arguments);
            },
            forEachContext
          );
        },
        count: function(children) {
          var n = 0;
          mapChildren(children, function() {
            n++;
          });
          return n;
        },
        toArray: function(children) {
          return mapChildren(children, function(child) {
            return child;
          }) || [];
        },
        only: function(children) {
          if (!isValidElement(children))
            throw Error(
              "React.Children.only expected to receive a single React element child."
            );
          return children;
        }
      };
      exports2.Activity = REACT_ACTIVITY_TYPE;
      exports2.Children = fnName;
      exports2.Component = Component;
      exports2.Fragment = REACT_FRAGMENT_TYPE;
      exports2.Profiler = REACT_PROFILER_TYPE;
      exports2.PureComponent = PureComponent;
      exports2.StrictMode = REACT_STRICT_MODE_TYPE;
      exports2.Suspense = REACT_SUSPENSE_TYPE;
      exports2.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
      exports2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
      exports2.__COMPILER_RUNTIME = deprecatedAPIs;
      exports2.act = function(callback) {
        var prevActQueue = ReactSharedInternals.actQueue, prevActScopeDepth = actScopeDepth;
        actScopeDepth++;
        var queue = ReactSharedInternals.actQueue = null !== prevActQueue ? prevActQueue : [], didAwaitActCall = false;
        try {
          var result = callback();
        } catch (error) {
          ReactSharedInternals.thrownErrors.push(error);
        }
        if (0 < ReactSharedInternals.thrownErrors.length)
          throw popActScope(prevActQueue, prevActScopeDepth), callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
        if (null !== result && "object" === typeof result && "function" === typeof result.then) {
          var thenable = result;
          queueSeveralMicrotasks(function() {
            didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
              "You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"
            ));
          });
          return {
            then: function(resolve, reject) {
              didAwaitActCall = true;
              thenable.then(
                function(returnValue) {
                  popActScope(prevActQueue, prevActScopeDepth);
                  if (0 === prevActScopeDepth) {
                    try {
                      flushActQueue(queue), enqueueTask(function() {
                        return recursivelyFlushAsyncActWork(
                          returnValue,
                          resolve,
                          reject
                        );
                      });
                    } catch (error$0) {
                      ReactSharedInternals.thrownErrors.push(error$0);
                    }
                    if (0 < ReactSharedInternals.thrownErrors.length) {
                      var _thrownError = aggregateErrors(
                        ReactSharedInternals.thrownErrors
                      );
                      ReactSharedInternals.thrownErrors.length = 0;
                      reject(_thrownError);
                    }
                  } else resolve(returnValue);
                },
                function(error) {
                  popActScope(prevActQueue, prevActScopeDepth);
                  0 < ReactSharedInternals.thrownErrors.length ? (error = aggregateErrors(
                    ReactSharedInternals.thrownErrors
                  ), ReactSharedInternals.thrownErrors.length = 0, reject(error)) : reject(error);
                }
              );
            }
          };
        }
        var returnValue$jscomp$0 = result;
        popActScope(prevActQueue, prevActScopeDepth);
        0 === prevActScopeDepth && (flushActQueue(queue), 0 !== queue.length && queueSeveralMicrotasks(function() {
          didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
            "A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"
          ));
        }), ReactSharedInternals.actQueue = null);
        if (0 < ReactSharedInternals.thrownErrors.length)
          throw callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
        return {
          then: function(resolve, reject) {
            didAwaitActCall = true;
            0 === prevActScopeDepth ? (ReactSharedInternals.actQueue = queue, enqueueTask(function() {
              return recursivelyFlushAsyncActWork(
                returnValue$jscomp$0,
                resolve,
                reject
              );
            })) : resolve(returnValue$jscomp$0);
          }
        };
      };
      exports2.addTransitionType = addTransitionType;
      exports2.cache = function(fn) {
        return function() {
          return fn.apply(null, arguments);
        };
      };
      exports2.cacheSignal = function() {
        return null;
      };
      exports2.captureOwnerStack = function() {
        var getCurrentStack = ReactSharedInternals.getCurrentStack;
        return null === getCurrentStack ? null : getCurrentStack();
      };
      exports2.cloneElement = function(element, config, children) {
        if (null === element || void 0 === element)
          throw Error(
            "The argument must be a React element, but you passed " + element + "."
          );
        var props = assign({}, element.props), key = element.key, owner2 = element._owner;
        if (null != config) {
          var JSCompiler_inline_result;
          a: {
            if (hasOwnProperty.call(config, "ref") && (JSCompiler_inline_result = Object.getOwnPropertyDescriptor(
              config,
              "ref"
            ).get) && JSCompiler_inline_result.isReactWarning) {
              JSCompiler_inline_result = false;
              break a;
            }
            JSCompiler_inline_result = void 0 !== config.ref;
          }
          JSCompiler_inline_result && (owner2 = getOwner());
          hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key);
          for (propName in config)
            !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
        }
        var propName = arguments.length - 2;
        if (1 === propName) props.children = children;
        else if (1 < propName) {
          JSCompiler_inline_result = Array(propName);
          for (var i = 0; i < propName; i++)
            JSCompiler_inline_result[i] = arguments[i + 2];
          props.children = JSCompiler_inline_result;
        }
        props = ReactElement(
          element.type,
          key,
          props,
          owner2,
          element._debugStack,
          element._debugTask
        );
        for (key = 2; key < arguments.length; key++)
          validateChildKeys(arguments[key]);
        return props;
      };
      exports2.createContext = function(defaultValue) {
        defaultValue = {
          $$typeof: REACT_CONTEXT_TYPE,
          _currentValue: defaultValue,
          _currentValue2: defaultValue,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        };
        defaultValue.Provider = defaultValue;
        defaultValue.Consumer = {
          $$typeof: REACT_CONSUMER_TYPE,
          _context: defaultValue
        };
        defaultValue._currentRenderer = null;
        defaultValue._currentRenderer2 = null;
        return defaultValue;
      };
      exports2.createElement = function(type, config, children) {
        for (var i = 2; i < arguments.length; i++)
          validateChildKeys(arguments[i]);
        var propName;
        i = {};
        var key = null;
        if (null != config)
          for (propName in didWarnAboutOldJSXRuntime || !("__self" in config) || "key" in config || (didWarnAboutOldJSXRuntime = true, console.warn(
            "Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform"
          )), hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key), config)
            hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (i[propName] = config[propName]);
        var childrenLength = arguments.length - 2;
        if (1 === childrenLength) i.children = children;
        else if (1 < childrenLength) {
          for (var childArray = Array(childrenLength), _i = 0; _i < childrenLength; _i++)
            childArray[_i] = arguments[_i + 2];
          Object.freeze && Object.freeze(childArray);
          i.children = childArray;
        }
        if (type && type.defaultProps)
          for (propName in childrenLength = type.defaultProps, childrenLength)
            void 0 === i[propName] && (i[propName] = childrenLength[propName]);
        key && defineKeyPropWarningGetter(
          i,
          "function" === typeof type ? type.displayName || type.name || "Unknown" : type
        );
        (propName = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++) ? (childArray = Error.stackTraceLimit, Error.stackTraceLimit = 10, childrenLength = Error("react-stack-top-frame"), Error.stackTraceLimit = childArray) : childrenLength = unknownOwnerDebugStack;
        return ReactElement(
          type,
          key,
          i,
          getOwner(),
          childrenLength,
          propName ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
      exports2.createRef = function() {
        var refObject = { current: null };
        Object.seal(refObject);
        return refObject;
      };
      exports2.forwardRef = function(render) {
        null != render && render.$$typeof === REACT_MEMO_TYPE ? console.error(
          "forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."
        ) : "function" !== typeof render ? console.error(
          "forwardRef requires a render function but was given %s.",
          null === render ? "null" : typeof render
        ) : 0 !== render.length && 2 !== render.length && console.error(
          "forwardRef render functions accept exactly two parameters: props and ref. %s",
          1 === render.length ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."
        );
        null != render && null != render.defaultProps && console.error(
          "forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?"
        );
        var elementType = { $$typeof: REACT_FORWARD_REF_TYPE, render }, ownName;
        Object.defineProperty(elementType, "displayName", {
          enumerable: false,
          configurable: true,
          get: function() {
            return ownName;
          },
          set: function(name) {
            ownName = name;
            render.name || render.displayName || (Object.defineProperty(render, "name", { value: name }), render.displayName = name);
          }
        });
        return elementType;
      };
      exports2.isValidElement = isValidElement;
      exports2.lazy = function(ctor) {
        ctor = { _status: -1, _result: ctor };
        var lazyType = {
          $$typeof: REACT_LAZY_TYPE,
          _payload: ctor,
          _init: lazyInitializer
        }, ioInfo = {
          name: "lazy",
          start: -1,
          end: -1,
          value: null,
          owner: null,
          debugStack: Error("react-stack-top-frame"),
          debugTask: console.createTask ? console.createTask("lazy()") : null
        };
        ctor._ioInfo = ioInfo;
        lazyType._debugInfo = [{ awaited: ioInfo }];
        return lazyType;
      };
      exports2.memo = function(type, compare) {
        null == type && console.error(
          "memo: The first argument must be a component. Instead received: %s",
          null === type ? "null" : typeof type
        );
        compare = {
          $$typeof: REACT_MEMO_TYPE,
          type,
          compare: void 0 === compare ? null : compare
        };
        var ownName;
        Object.defineProperty(compare, "displayName", {
          enumerable: false,
          configurable: true,
          get: function() {
            return ownName;
          },
          set: function(name) {
            ownName = name;
            type.name || type.displayName || (Object.defineProperty(type, "name", { value: name }), type.displayName = name);
          }
        });
        return compare;
      };
      exports2.startTransition = startTransition;
      exports2.unstable_useCacheRefresh = function() {
        return resolveDispatcher().useCacheRefresh();
      };
      exports2.use = function(usable) {
        return resolveDispatcher().use(usable);
      };
      exports2.useActionState = function(action, initialState2, permalink) {
        return resolveDispatcher().useActionState(
          action,
          initialState2,
          permalink
        );
      };
      exports2.useCallback = function(callback, deps) {
        return resolveDispatcher().useCallback(callback, deps);
      };
      exports2.useContext = function(Context) {
        var dispatcher = resolveDispatcher();
        Context.$$typeof === REACT_CONSUMER_TYPE && console.error(
          "Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"
        );
        return dispatcher.useContext(Context);
      };
      exports2.useDebugValue = function(value, formatterFn) {
        return resolveDispatcher().useDebugValue(value, formatterFn);
      };
      exports2.useDeferredValue = function(value, initialValue) {
        return resolveDispatcher().useDeferredValue(value, initialValue);
      };
      exports2.useEffect = function(create, deps) {
        null == create && console.warn(
          "React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        );
        return resolveDispatcher().useEffect(create, deps);
      };
      exports2.useEffectEvent = function(callback) {
        return resolveDispatcher().useEffectEvent(callback);
      };
      exports2.useId = function() {
        return resolveDispatcher().useId();
      };
      exports2.useImperativeHandle = function(ref, create, deps) {
        return resolveDispatcher().useImperativeHandle(ref, create, deps);
      };
      exports2.useInsertionEffect = function(create, deps) {
        null == create && console.warn(
          "React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        );
        return resolveDispatcher().useInsertionEffect(create, deps);
      };
      exports2.useLayoutEffect = function(create, deps) {
        null == create && console.warn(
          "React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        );
        return resolveDispatcher().useLayoutEffect(create, deps);
      };
      exports2.useMemo = function(create, deps) {
        return resolveDispatcher().useMemo(create, deps);
      };
      exports2.useOptimistic = function(passthrough, reducer) {
        return resolveDispatcher().useOptimistic(passthrough, reducer);
      };
      exports2.useReducer = function(reducer, initialArg, init) {
        return resolveDispatcher().useReducer(reducer, initialArg, init);
      };
      exports2.useRef = function(initialValue) {
        return resolveDispatcher().useRef(initialValue);
      };
      exports2.useState = function(initialState2) {
        return resolveDispatcher().useState(initialState2);
      };
      exports2.useSyncExternalStore = function(subscribe2, getSnapshot, getServerSnapshot) {
        return resolveDispatcher().useSyncExternalStore(
          subscribe2,
          getSnapshot,
          getServerSnapshot
        );
      };
      exports2.useTransition = function() {
        return resolveDispatcher().useTransition();
      };
      exports2.version = "19.3.1";
      "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  }
});

// node_modules/react/index.js
var require_react = __commonJS({
  "node_modules/react/index.js"(exports2, module2) {
    "use strict";
    if (process.env.NODE_ENV === "production") {
      module2.exports = require_react_production();
    } else {
      module2.exports = require_react_development();
    }
  }
});

// src/test-api.ts
var test_api_exports = {};
__export(test_api_exports, {
  LEVELS: () => LEVELS,
  addDays: () => addDays,
  addMonths: () => addMonths,
  compileFilter: () => compileFilter,
  extractDate: () => extractDate,
  firstOccurrence: () => firstOccurrence,
  forCloud: () => forCloud,
  levelFor: () => levelFor,
  merge: () => merge,
  needsPush: () => needsPush,
  nextOccurrence: () => nextOccurrence,
  parseDateInput: () => parseDateInput,
  parseQuickAdd: () => parseQuickAdd,
  parseRule: () => parseRule,
  stampDiff: () => stampDiff,
  store: () => store_exports,
  streaks: () => streaks,
  today: () => today,
  weekday: () => weekday
});
module.exports = __toCommonJS(test_api_exports);

// src/lib/merge.ts
var COLLECTIONS = ["tasks", "projects", "sections", "labels", "filters"];
function stampDiff(prev, next, now = Date.now()) {
  const stamps = { ...next.stamps ?? {} };
  const tombs = { ...next.tombs ?? {} };
  for (const c of COLLECTIONS) {
    const before = new Map(prev[c].map((x) => [x.id, x]));
    const after = /* @__PURE__ */ new Set();
    for (const item of next[c]) {
      after.add(item.id);
      if (before.get(item.id) !== item) stamps[`${c}:${item.id}`] = now;
    }
    for (const id of before.keys()) if (!after.has(id)) tombs[`${c}:${id}`] = now;
  }
  if (prev.settings !== next.settings) stamps.settings = now;
  if (prev.viewOptions !== next.viewOptions) stamps.viewOptions = now;
  let counts = next.counts ?? {};
  const add = (key, n) => {
    if (!n) return;
    const dev = next.device ?? "device", mine = counts[dev] ?? {};
    counts = { ...counts, [dev]: { ...mine, [key]: { n: (mine[key]?.n ?? 0) + n, t: now } } };
  };
  if (prev.completions !== next.completions)
    for (const d of /* @__PURE__ */ new Set([...Object.keys(prev.completions), ...Object.keys(next.completions)])) add(d, (next.completions[d] ?? 0) - (prev.completions[d] ?? 0));
  add("points", next.points - prev.points);
  return { stamps, tombs, counts };
}
function keepLocalBytes(remote, local) {
  if (!local) return remote;
  const byId = new Map(local.map((c) => [c.id, c]));
  return remote.map((c) => {
    const l = byId.get(c.id);
    if (c.attachment && !c.attachment.dataUrl && l?.attachment?.dataUrl) return { ...c, attachment: l.attachment };
    return c;
  });
}
function keepLocalSound(remote, local) {
  if (remote.kind === "custom" && !remote.dataUrl && local.kind === "custom" && local.name === remote.name) return local;
  return remote;
}
function merge(local, remote) {
  const ls = local.stamps ?? {}, rs = remote.stamps ?? {};
  const lt = local.tombs ?? {}, rt = remote.tombs ?? {};
  const out = { ...local };
  const stamps = { ...rs, ...ls };
  const tombs = { ...rt, ...lt };
  for (const k of Object.keys(rs)) stamps[k] = Math.max(ls[k] ?? 0, rs[k]);
  for (const k of Object.keys(rt)) tombs[k] = Math.max(lt[k] ?? 0, rt[k]);
  for (const c of COLLECTIONS) {
    const L = new Map(local[c].map((x) => [x.id, x]));
    const R = new Map(remote[c].map((x) => [x.id, x]));
    const ids = [...L.keys(), ...[...R.keys()].filter((id) => !L.has(id))];
    const merged = [];
    for (const id of ids) {
      const key = `${c}:${id}`;
      if ((tombs[key] ?? 0) > (stamps[key] ?? 0)) continue;
      const l = L.get(id), r = R.get(id);
      let pick = (rs[key] ?? 0) > (ls[key] ?? 0) ? r ?? l : l ?? r;
      if (!pick) continue;
      if (pick === r && l && "comments" in pick) pick = { ...pick, comments: keepLocalBytes(pick.comments, l.comments) };
      merged.push(pick);
    }
    out[c] = merged;
  }
  if ((rs.settings ?? 0) > (ls.settings ?? 0)) {
    const s = remote.settings;
    out.settings = {
      ...local.settings,
      ...s,
      completeSound: keepLocalSound(s.completeSound, local.settings.completeSound),
      dailyGoalSound: keepLocalSound(s.dailyGoalSound, local.settings.dailyGoalSound),
      weeklyGoalSound: keepLocalSound(s.weeklyGoalSound, local.settings.weeklyGoalSound)
    };
  }
  if ((rs.viewOptions ?? 0) > (ls.viewOptions ?? 0)) out.viewOptions = remote.viewOptions;
  const act = /* @__PURE__ */ new Map();
  for (const a of [...local.activity, ...remote.activity]) act.set(a.id, a);
  out.activity = [...act.values()].sort((a, b) => b.at - a.at || (a.id < b.id ? -1 : 1)).slice(0, 5e3);
  out.counts = { ...remote.counts };
  for (const [dev, mine] of Object.entries(local.counts ?? {})) {
    const theirs = out.counts[dev] ?? {}, both = { ...theirs };
    for (const [k, v] of Object.entries(mine)) if (!theirs[k] || v.t >= theirs[k].t) both[k] = v;
    out.counts[dev] = both;
  }
  const total = {};
  for (const c of Object.values(out.counts)) for (const [k, v] of Object.entries(c)) total[k] = (total[k] ?? 0) + v.n;
  out.points = Math.max(0, total.points ?? 0);
  delete total.points;
  out.completions = Object.fromEntries(Object.entries(total).map(([d, n]) => [d, Math.max(0, n)]));
  out.goalHit = { ...remote.goalHit, ...local.goalHit };
  out.pointsLog = local.pointsLog.length >= remote.pointsLog.length ? local.pointsLog : remote.pointsLog;
  out.stamps = stamps;
  out.tombs = tombs;
  return out;
}
function needsPush(merged, remote) {
  if (!remote) return true;
  const rs = remote.stamps ?? {}, rt = remote.tombs ?? {};
  for (const [k, v] of Object.entries(merged.stamps ?? {})) if ((rs[k] ?? 0) < v) return true;
  for (const [k, v] of Object.entries(merged.tombs ?? {})) if ((rt[k] ?? 0) < v) return true;
  for (const [dev, days] of Object.entries(merged.counts ?? {})) for (const [k, v] of Object.entries(days)) if ((remote.counts?.[dev]?.[k]?.t ?? 0) < v.t) return true;
  return merged.activity.length > 0 && merged.activity[0].id !== remote.activity[0]?.id;
}
function forCloud(s) {
  const strip = (cs) => cs.map((c) => c.attachment ? { ...c, attachment: { ...c.attachment, dataUrl: "" } } : c);
  const sound = (r) => r.kind === "custom" ? { ...r, dataUrl: "" } : r;
  const tombCutoff = Date.now() - 90 * 864e5;
  const { device: _own, ...rest } = s;
  return {
    ...rest,
    tasks: s.tasks.map((t) => t.comments.some((c) => c.attachment) ? { ...t, comments: strip(t.comments) } : t),
    projects: s.projects.map((p) => p.comments.some((c) => c.attachment) ? { ...p, comments: strip(p.comments) } : p),
    settings: { ...s.settings, completeSound: sound(s.settings.completeSound), dailyGoalSound: sound(s.settings.dailyGoalSound), weeklyGoalSound: sound(s.settings.weeklyGoalSound) },
    activity: s.activity.slice(0, 1500),
    pointsLog: s.pointsLog.slice(0, 300),
    tombs: Object.fromEntries(Object.entries(s.tombs ?? {}).filter(([, v]) => v > tombCutoff))
  };
}

// src/lib/dates.ts
var pad = (n) => String(n).padStart(2, "0");
function toISO(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function fromISO(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function today() {
  return toISO(/* @__PURE__ */ new Date());
}
function addDays(iso, n) {
  const d = fromISO(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
}
function addMonths(iso, n, dayOfMonth) {
  const d = fromISO(iso);
  const want = dayOfMonth ?? d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + n);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(want, last));
  return toISO(d);
}
function weekday(iso) {
  return fromISO(iso).getDay();
}
function startOfWeek(iso, first) {
  const wd = weekday(iso);
  return addDays(iso, -((wd - first + 7) % 7));
}

// src/lib/recur.ts
var WD = {
  sun: 0,
  sunday: 0,
  mon: 1,
  monday: 1,
  tue: 2,
  tues: 2,
  tuesday: 2,
  wed: 3,
  wednesday: 3,
  thu: 4,
  thur: 4,
  thurs: 4,
  thursday: 4,
  fri: 5,
  friday: 5,
  sat: 6,
  saturday: 6
};
function parseRule(text) {
  let s = text.trim().toLowerCase();
  const shorthand = { daily: "every day", weekly: "every week", monthly: "every month", yearly: "every year", annually: "every year" };
  if (shorthand[s]) s = shorthand[s];
  const m = /^every(!)?\s+(.*)$/.exec(s);
  if (!m) return null;
  const fromCompletion = !!m[1];
  let rest = m[2].replace(/\s+(at|@)\s+.*$/, "").replace(/\s+\d{1,2}(:\d{2})?\s*(am|pm)$/, "").trim();
  rest = rest.replace(/^other\s+/, "2 ");
  if (rest === "weekday" || rest === "workday") return { unit: "week", interval: 1, weekdays: [1, 2, 3, 4, 5], fromCompletion };
  if (rest === "weekend") return { unit: "week", interval: 1, weekdays: [0, 6], fromCompletion };
  const num = /^(\d+)?\s*(day|days|week|weeks|month|months|year|years)$/.exec(rest);
  if (num) {
    const unit = num[2].replace(/s$/, "");
    return { unit, interval: Number(num[1] || 1), fromCompletion };
  }
  const nth = /^(\d{1,2})(st|nd|rd|th)?$/.exec(rest);
  if (nth) return { unit: "month", interval: 1, monthDay: Number(nth[1]), fromCompletion };
  const days = rest.split(/\s*(?:,|and)\s*/).map((p) => WD[p.trim()]);
  if (days.length && days.every((d) => d !== void 0)) return { unit: "week", interval: 1, weekdays: [...new Set(days)].sort(), fromCompletion };
  return null;
}
function firstOccurrence(rule, from) {
  if (rule.weekdays) {
    for (let i = 0; i < 7; i++) {
      const d = addDays(from, i);
      if (rule.weekdays.includes(weekday(d))) return d;
    }
  }
  if (rule.monthDay) {
    const d = fromISO(from);
    if (d.getDate() <= rule.monthDay) return addMonths(from, 0, rule.monthDay);
    return addMonths(from, 1, rule.monthDay);
  }
  return from;
}
function nextOccurrence(rule, current2) {
  const base = rule.fromCompletion ? today() : current2;
  if (rule.weekdays) {
    for (let i = 1; i <= 7 * rule.interval + 7; i++) {
      const d = addDays(base, i);
      if (rule.weekdays.includes(weekday(d))) return d;
    }
  }
  let next;
  switch (rule.unit) {
    case "day":
      next = addDays(base, rule.interval);
      break;
    case "week":
      next = addDays(base, 7 * rule.interval);
      break;
    case "month":
      next = addMonths(base, rule.interval, rule.monthDay);
      break;
    case "year":
      next = addMonths(base, 12 * rule.interval);
      break;
  }
  const t = today();
  while (!rule.fromCompletion && next < t && rule.unit === "day") next = addDays(next, rule.interval);
  return next;
}

// src/lib/parse.ts
var WD2 = "(?:sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat)(?:day|sday|nesday|rsday|urday)?";
var MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
var MON = "(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*";
var RECUR_RE = new RegExp(
  `\\b(every!?\\s+(?:other\\s+)?(?:(?:\\d+\\s+)?(?:days?|weeks?|months?|years?)|weekday|workday|weekend|\\d{1,2}(?:st|nd|rd|th)?|${WD2}(?:\\s*(?:,|and)\\s*${WD2})*)|daily|weekly|monthly|yearly)\\b`,
  "i"
);
var DATE_RE = new RegExp(
  [
    "\\b(?:today|tod|tonight|tomorrow|tmrw?|yesterday)\\b",
    "\\bnext\\s+(?:week|month|year|weekend)\\b",
    "\\bthis\\s+weekend\\b",
    "\\b(?:in\\s+)?\\d+\\s+(?:days?|weeks?|months?)\\b(?!\\s+(?:before|ago))",
    `\\b(?:next\\s+|this\\s+)?${WD2}\\b`,
    `\\b${MON}\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s+\\d{4})?\\b`,
    `\\b\\d{1,2}(?:st|nd|rd|th)?\\s+${MON}(?:\\s+\\d{4})?\\b`,
    "\\b\\d{4}-\\d{2}-\\d{2}\\b",
    "\\b\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?\\b"
  ].join("|"),
  "i"
);
var TIME_RE = /\b(?:at\s+|@\s*)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b|\b(?:at\s+)(\d{1,2})(?::(\d{2}))?\b|\b(\d{1,2}):(\d{2})\b|\b(noon|midnight|morning|evening)\b/i;
function wdIndex(s) {
  const k = s.toLowerCase().slice(0, 3);
  return ["sun", "mon", "tue", "wed", "thu", "fri", "sat"].indexOf(k);
}
function resolveDate(phrase, p) {
  const s = phrase.toLowerCase().trim();
  const t = today();
  if (/^(today|tod|tonight)$/.test(s)) return t;
  if (/^(tomorrow|tmrw?)$/.test(s)) return addDays(t, 1);
  if (s === "yesterday") return addDays(t, -1);
  if (s === "next week") {
    const sow = startOfWeek(t, p.startOfWeek);
    const nw = addDays(sow, 7);
    return addDays(nw, (p.nextWeekDay - p.startOfWeek + 7) % 7);
  }
  if (s === "next month") return addMonths(t.slice(0, 8) + "01", 1);
  if (s === "next year") return `${Number(t.slice(0, 4)) + 1}-01-01`;
  if (s === "this weekend" || s === "next weekend") {
    const base = s === "next weekend" ? addDays(t, 7) : t;
    const d = (p.weekendDay - weekday(base) + 7) % 7;
    return addDays(base, d);
  }
  let m = /^(?:in\s+)?(\d+)\s+(day|week|month)s?$/.exec(s);
  if (m) {
    const n = Number(m[1]);
    return m[2] === "day" ? addDays(t, n) : m[2] === "week" ? addDays(t, 7 * n) : addMonths(t, n);
  }
  m = /^(next\s+|this\s+)?([a-z]+)$/.exec(s);
  if (m && wdIndex(m[2]) >= 0) {
    let d = (wdIndex(m[2]) - weekday(t) + 7) % 7;
    if (d === 0) d = 7;
    return addDays(t, d);
  }
  m = /^([a-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?$/.exec(s) || null;
  let month = -1, day = 0, year = null;
  if (m && MONTHS.indexOf(m[1].slice(0, 3)) >= 0) {
    month = MONTHS.indexOf(m[1].slice(0, 3));
    day = Number(m[2]);
    year = m[3] ? Number(m[3]) : null;
  }
  m = /^(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]+)(?:\s+(\d{4}))?$/.exec(s);
  if (m && MONTHS.indexOf(m[2].slice(0, 3)) >= 0) {
    month = MONTHS.indexOf(m[2].slice(0, 3));
    day = Number(m[1]);
    year = m[3] ? Number(m[3]) : null;
  }
  m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (m) return s;
  m = /^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(s);
  if (m) {
    month = Number(m[1]) - 1;
    day = Number(m[2]);
    year = m[3] ? Number(m[3].length === 2 ? "20" + m[3] : m[3]) : null;
  }
  if (month >= 0 && day >= 1 && day <= 31) {
    const now = /* @__PURE__ */ new Date();
    let d = new Date(year ?? now.getFullYear(), month, day);
    if (year === null && toISO(d) < t) d = new Date(now.getFullYear() + 1, month, day);
    return toISO(d);
  }
  return null;
}
function resolveTime(m) {
  const word = m[8]?.toLowerCase();
  if (word) return { noon: "12:00", midnight: "00:00", morning: "09:00", evening: "18:00" }[word] ?? null;
  let h, min;
  if (m[1]) {
    h = Number(m[1]);
    min = Number(m[2] || 0);
    const ap = m[3].toLowerCase();
    if (h > 12) return null;
    if (ap === "pm" && h < 12) h += 12;
    if (ap === "am" && h === 12) h = 0;
  } else if (m[4]) {
    h = Number(m[4]);
    min = Number(m[5] || 0);
  } else {
    h = Number(m[6]);
    min = Number(m[7]);
  }
  if (h > 23 || min > 59) return null;
  return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
}
var TR_DAYS = ["pazar", "pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi"];
var TR_WD = "(?:pazartesi|pazar|salı|çarşamba|perşembe|cumartesi|cuma)(?:\\s+günü)?";
var TR_MONTHS = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];
var TR_UNIT = { "gün": "day", hafta: "week", ay: "month", "yıl": "year" };
var tr = (re) => new RegExp(`(?<![\\p{L}\\d])(?:${re})(?:['’]?(?:de|da|te|ta|e|a|ye|ya))?(?![\\p{L}\\d:])`, "iu");
var low = (s) => s.toLocaleLowerCase("tr").replace(/\s+/g, " ").trim();
var trDay = (s) => TR_DAYS.indexOf(low(s).replace(/ günü$/, ""));
var EN = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
var TR_RECUR = tr(`her\\s+hafta\\s*sonu|her\\s+(?:(\\d+)\\s+)?(gün|hafta|ay|yıl)|hafta\\s+içi(?:\\s+her\\s+gün)?|(\\d+)\\s+(günde|haftada|ayda)\\s+bir|her\\s+(${TR_WD}(?:\\s*(?:,|ve)\\s*${TR_WD})*)`);
var TR_DATE = tr(`(bugün|yarın|öbür\\s+gün|bu\\s+(?:akşam|gece)|haftaya|gelecek\\s+hafta|gelecek\\s+ay|(?:bu\\s+)?hafta\\s*sonu)|(\\d+)\\s+(gün|hafta|ay)\\s+sonra|(\\d{1,2})\\s+(${TR_MONTHS.join("|")})(?:\\s+(\\d{4}))?|((?:haftaya\\s+|bu\\s+)?${TR_WD})`);
var TR_TIME = tr("(?:(sabah|öğleden\\s+sonra|akşam|gece)\\s+)?(?:saat\\s+)?(\\d{1,2})[:.](\\d{2})|(sabah|öğleden\\s+sonra|akşam|gece)\\s+(?:saat\\s+)?(\\d{1,2})|saat\\s+(\\d{1,2})");
function turkish(text, p) {
  const spans = [];
  let rest = text, date = null, time = null, recurrence = null;
  const cut = (m2) => {
    spans.push(m2[0]);
    rest = rest.replace(m2[0], " ");
  };
  const t = today();
  let m = TR_RECUR.exec(rest);
  if (m) {
    if (m[2]) recurrence = m[1] ? `every ${m[1]} ${TR_UNIT[low(m[2])]}s` : `every ${TR_UNIT[low(m[2])]}`;
    else if (m[4]) recurrence = `every ${m[3]} ${TR_UNIT[low(m[4]).replace(/d[ea]$/, "")]}s`;
    else if (m[5]) recurrence = `every ${m[5].split(/\s*(?:,|(?<=\s)ve(?=\s))\s*/u).map((x) => EN[trDay(x)]).join(", ")}`;
    else recurrence = /sonu/i.test(m[0]) ? "every weekend" : "every weekday";
    cut(m);
  }
  m = TR_DATE.exec(rest);
  if (m) {
    if (m[1]) {
      const w = low(m[1]);
      if (w === "bugün") date = t;
      else if (w === "yarın") date = addDays(t, 1);
      else if (w === "öbür gün") date = addDays(t, 2);
      else if (w.startsWith("bu ") && !w.endsWith("sonu")) {
        date = t;
        time = w === "bu gece" ? "22:00" : "20:00";
      } else date = resolveDate(w === "gelecek ay" ? "next month" : w.endsWith("sonu") ? "this weekend" : "next week", p);
    } else if (m[2]) date = m[3] && low(m[3]) === "ay" ? addMonths(t, Number(m[2])) : addDays(t, Number(m[2]) * (low(m[3]) === "hafta" ? 7 : 1));
    else if (m[4]) date = resolveDate(`${m[4]} ${MONTHS[TR_MONTHS.indexOf(low(m[5]))]}${m[6] ? ` ${m[6]}` : ""}`, p);
    else if (m[7]) {
      const next = /^haftaya/i.test(m[7]), d = (trDay(m[7].replace(/^(haftaya|bu)\s+/i, "")) - weekday(t) + 7) % 7;
      date = addDays(t, (d || 7) + (next && d ? 7 : 0));
    }
    if (date) cut(m);
  }
  m = TR_TIME.exec(rest);
  if (m && (date || recurrence || !m[2] || /saat/i.test(m[0]))) {
    const part = low(m[1] ?? m[4] ?? ""), min = Number(m[3] ?? 0);
    let h = Number(m[2] ?? m[5] ?? m[6]);
    if (h < 12 && (part === "akşam" || part === "öğleden sonra" || part === "gece" && h >= 8)) h += 12;
    if (part === "gece" && h === 12) h = 0;
    if (h < 24 && min < 60) {
      time = `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
      cut(m);
    }
  }
  return { rest, spans, date, time, recurrence };
}
function extractDate(text, p) {
  const found = turkish(text, p), spans = found.spans;
  let { rest, recurrence, date, time } = found;
  const r = recurrence ? null : RECUR_RE.exec(rest);
  if (r && parseRule(r[1])) {
    recurrence = r[1].toLowerCase();
    spans.push(r[0]);
    rest = rest.replace(r[0], " ");
  }
  const d = date ? null : DATE_RE.exec(rest);
  if (d) {
    const res = resolveDate(d[0], p);
    if (res) {
      date = res;
      spans.push(d[0]);
      rest = rest.replace(d[0], " ");
      if (/^tonight$/i.test(d[0])) time = "20:00";
    }
  }
  const tm = time && !/^tonight$/i.test(d?.[0] ?? "") ? null : TIME_RE.exec(rest);
  if (tm && (date || recurrence || /\b(at|@)\s/i.test(tm[0]) || /am|pm/i.test(tm[0]))) {
    const res = resolveTime(tm);
    if (res) {
      time = res;
      spans.push(tm[0]);
      rest = rest.replace(tm[0], " ");
    }
  }
  if (recurrence) {
    const rule = parseRule(recurrence);
    date = firstOccurrence(rule, date ?? today());
  } else if (time && !date) {
    date = today();
    const now = /* @__PURE__ */ new Date();
    const [h, mm] = time.split(":").map(Number);
    if (h * 60 + mm < now.getHours() * 60 + now.getMinutes()) date = addDays(date, 1);
  }
  return { parsed: date ? { date, time, recurrence } : null, rest: rest.replace(/\s{2,}/g, " ").trim(), spans };
}
function parseDateInput(text, p) {
  if (!text.trim()) return null;
  return extractDate(text, p).parsed;
}
function parseQuickAdd(text, p, smartDates) {
  let s = ` ${text} `;
  const spans = [];
  const take = (re) => {
    const m2 = re.exec(s);
    if (m2) {
      spans.push(m2[0].trim());
      s = s.replace(m2[0], " ");
    }
    return m2;
  };
  const labels = [];
  let m;
  const proj = take(/\s#(?:"([^"]+)"|([^\s#@]+))/);
  const project = proj ? (proj[1] ?? proj[2]).replace(/_/g, " ") : null;
  const sec = take(/\s\/(?:"([^"]+)"|([^\s/]+))/);
  const section = sec ? (sec[1] ?? sec[2]).replace(/_/g, " ") : null;
  while (m = take(/\s@(?:"([^"]+)"|([^\s@#]+))/)) labels.push((m[1] ?? m[2]).replace(/_/g, " "));
  const pr = take(/\s[pP]([1-4])(?=\s)/);
  const priority = pr ? Number(pr[1]) : null;
  let deadline = null;
  const dl = take(/\{([^}]+)\}/);
  if (dl) deadline = parseDateInput(dl[1], p)?.date ?? null;
  let duration = null;
  const du = take(/\s(?:for\s+)?(\d+)\s*(h|hr|hrs|hours?)(?:\s*(\d+)\s*(?:m|min|mins|minutes?))?(?=\s)|\s(?:for\s+)?(\d+)\s*(?:m|min|mins|minutes)(?=\s)/i);
  const dt = du ? null : take(/\s(?:(\d+)\s*saat(?:lik)?(?:\s+(\d+)\s*(?:dk|dakika))?|(\d+)\s*(?:dk|dakika)(?:lık)?)(?=\s)(?!\s+sonra)/iu);
  if (dt) duration = dt[1] ? Number(dt[1]) * 60 + Number(dt[2] || 0) : Number(dt[3]);
  if (du) duration = du[1] ? Number(du[1]) * 60 + Number(du[3] || 0) : Number(du[4]);
  let due = null;
  if (smartDates) {
    const ex = extractDate(s, p);
    due = ex.parsed;
    spans.push(...ex.spans.map((x) => x.trim()));
    s = ex.rest;
  }
  return { content: s.replace(/\s{2,}/g, " ").trim(), due, priority, labels, project, section, deadline, duration, spans };
}

// src/lib/views.ts
var LEVELS = [
  { name: "Kitten", min: 0 },
  { name: "Explorer", min: 500 },
  { name: "Hunter", min: 2500 },
  { name: "Captain", min: 5e3 },
  { name: "Lynx", min: 7500 },
  { name: "Tiger", min: 1e4 },
  { name: "Lionheart", min: 2e4 },
  { name: "Golden Paw", min: 5e4 }
];
function levelFor(points) {
  let i = 0;
  while (i + 1 < LEVELS.length && points >= LEVELS[i + 1].min) i++;
  const next = LEVELS[i + 1];
  return { level: LEVELS[i], index: i, next, progress: next ? (points - LEVELS[i].min) / (next.min - LEVELS[i].min) : 1 };
}
function streaks(s) {
  const st = s.settings;
  if (st.dailyGoal <= 0) return { current: 0, longest: 0 };
  const dates = Object.keys(s.completions).sort();
  if (!dates.length) return { current: 0, longest: 0 };
  let longest = 0, run = 0;
  const t0 = today();
  let current2 = 0;
  for (let d = dates[0]; d <= t0; d = addDays(d, 1)) {
    const hit = (s.completions[d] ?? 0) >= st.dailyGoal;
    const off = st.daysOff.includes(weekday(d));
    if (hit) run++;
    else if (!off && d !== t0 && !st.vacation) run = 0;
    longest = Math.max(longest, run);
  }
  current2 = run;
  return { current: current2, longest };
}

// src/lib/filter.ts
function compileFilter(query, s) {
  return splitTop(query, ",").map((part) => ({ name: part.trim(), pred: compileExpr(part, s) }));
}
function splitTop(q, sep) {
  const out = [];
  let depth = 0, cur = "";
  for (const ch of q) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === sep && depth === 0) {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out.filter((x) => x.trim());
}
function compileExpr(q, s) {
  const tokens = tokenize(q);
  let i = 0;
  const peek = () => tokens[i];
  const parseOr = () => {
    let left = parseAnd();
    while (peek() === "|") {
      i++;
      const r = parseAnd();
      const l = left;
      left = (t) => l(t) || r(t);
    }
    return left;
  };
  const parseAnd = () => {
    let left = parseNot();
    while (peek() === "&") {
      i++;
      const r = parseNot();
      const l = left;
      left = (t) => l(t) && r(t);
    }
    return left;
  };
  const parseNot = () => {
    if (peek() === "!") {
      i++;
      const p = parseNot();
      return (t) => !p(t);
    }
    if (peek() === "(") {
      i++;
      const p = parseOr();
      if (peek() === ")") i++;
      return p;
    }
    const tok = tokens[i++];
    return tok === void 0 ? () => true : term(tok, s);
  };
  try {
    return parseOr();
  } catch {
    return () => false;
  }
}
function tokenize(q) {
  const out = [];
  let cur = "";
  const flush2 = () => {
    if (cur.trim()) out.push(cur.trim());
    cur = "";
  };
  for (let k = 0; k < q.length; k++) {
    const ch = q[k];
    if ("&|()".includes(ch) || ch === "!" && !cur.trim()) {
      flush2();
      out.push(ch);
    } else cur += ch;
  }
  flush2();
  return out;
}
function term(raw, s) {
  const tok = raw.trim();
  const low2 = tok.toLowerCase();
  const t0 = today();
  const prefs = s.settings;
  const projectIds = (name, deep) => {
    const ids = new Set(s.projects.filter((p) => p.name.toLowerCase() === name.toLowerCase()).map((p) => p.id));
    if (deep) {
      let added = true;
      while (added) {
        added = false;
        for (const p of s.projects) if (p.parentId && ids.has(p.parentId) && !ids.has(p.id)) {
          ids.add(p.id);
          added = true;
        }
      }
    }
    return ids;
  };
  if (low2 === "all" || low2 === "view all") return () => true;
  if (low2 === "today") return (t) => t.due?.date === t0;
  if (low2 === "tomorrow") return (t) => t.due?.date === addDays(t0, 1);
  if (low2 === "overdue" || low2 === "od") return (t) => !!t.due && (t.due.date < t0 || t.due.date === t0 && !!t.due.time && t.due.time < nowHM());
  if (low2 === "no date") return (t) => !t.due;
  if (low2 === "no time") return (t) => !!t.due && !t.due.time;
  if (low2 === "no deadline") return (t) => !t.deadline;
  if (low2 === "no labels") return (t) => t.labels.length === 0;
  if (low2 === "no priority") return (t) => t.priority === 4;
  if (low2 === "recurring") return (t) => !!t.due?.recurrence;
  if (low2 === "subtask") return (t) => !!t.parentId;
  if (low2 === "completed") return (t) => t.completed;
  let m = /^p([1-4])$/.exec(low2);
  if (m) return (t) => t.priority === Number(m[1]);
  m = /^(?:next\s+)?(\d+)\s+days?$/.exec(low2);
  if (m) {
    const end = addDays(t0, Number(m[1]));
    return (t) => !!t.due && t.due.date >= t0 && t.due.date <= end;
  }
  if (tok.startsWith("##")) {
    const ids = projectIds(tok.slice(2), true);
    return (t) => ids.has(t.projectId);
  }
  if (tok.startsWith("#")) {
    const ids = projectIds(tok.slice(1), false);
    return (t) => ids.has(t.projectId);
  }
  if (tok.startsWith("/")) {
    const name = tok.slice(1).toLowerCase();
    const ids = new Set(s.sections.filter((x) => x.name.toLowerCase() === name).map((x) => x.id));
    return (t) => !!t.sectionId && ids.has(t.sectionId);
  }
  if (tok.startsWith("@")) {
    const name = tok.slice(1).toLowerCase();
    if (name.endsWith("*")) {
      const pre = name.slice(0, -1);
      return (t) => t.labels.some((l) => l.toLowerCase().startsWith(pre));
    }
    return (t) => t.labels.some((l) => l.toLowerCase() === name);
  }
  m = /^search:\s*(.+)$/i.exec(tok);
  if (m) {
    const q = m[1].toLowerCase();
    return (t) => t.content.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
  }
  m = /^(due|deadline)\s+(before|after):\s*(.+)$/i.exec(tok);
  if (m) {
    const d2 = parseDateInput(m[3], prefs)?.date;
    if (!d2) return () => false;
    const field = m[1].toLowerCase();
    const get = (t) => field === "due" ? t.due?.date : t.deadline ?? void 0;
    return m[2].toLowerCase() === "before" ? (t) => !!get(t) && get(t) < d2 : (t) => !!get(t) && get(t) > d2;
  }
  m = /^(?:date|due|deadline):\s*(.+)$/i.exec(tok);
  if (m) {
    const d2 = parseDateInput(m[1], prefs)?.date;
    const isDl = /^deadline/i.test(tok);
    return (t) => !!d2 && (isDl ? t.deadline === d2 : t.due?.date === d2);
  }
  const d = parseDateInput(tok, prefs);
  if (d) return (t) => t.due?.date === d.date;
  return (t) => t.content.toLowerCase().includes(low2);
}
function nowHM() {
  const n = /* @__PURE__ */ new Date();
  return `${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`;
}

// src/store.ts
var store_exports = {};
__export(store_exports, {
  COLORS: () => COLORS,
  DEFAULT_SETTINGS: () => DEFAULT_SETTINGS,
  DEFAULT_VIEW: () => DEFAULT_VIEW,
  addComment: () => addComment,
  addFilter: () => addFilter,
  addLabel: () => addLabel,
  addProject: () => addProject,
  addSection: () => addSection,
  addTask: () => addTask,
  applyRemote: () => applyRemote,
  completeTask: () => completeTask,
  currentOwner: () => currentOwner,
  deleteComment: () => deleteComment,
  deleteFilter: () => deleteFilter,
  deleteLabel: () => deleteLabel,
  deleteProject: () => deleteProject,
  deleteSection: () => deleteSection,
  deleteTask: () => deleteTask,
  descendants: () => descendants,
  duplicateTask: () => duplicateTask,
  exportAll: () => exportAll,
  exportCsv: () => exportCsv,
  exportTemplate: () => exportTemplate,
  flush: () => flush,
  forget: () => forget,
  getState: () => getState,
  importAll: () => importAll,
  importTemplate: () => importTemplate,
  initStore: () => initStore,
  isReady: () => isReady,
  load: () => load,
  moveTaskTo: () => moveTaskTo,
  newTask: () => newTask,
  onUi: () => onUi,
  projectDescendants: () => projectDescendants,
  readBackup: () => readBackup,
  setViewOptions: () => setViewOptions,
  subscribe: () => subscribe,
  toast: () => toast,
  toggleTask: () => toggleTask,
  uid: () => uid,
  uncompleteTask: () => uncompleteTask,
  undo: () => undo,
  updateFilter: () => updateFilter,
  updateLabel: () => updateLabel,
  updateProject: () => updateProject,
  updateSection: () => updateSection,
  updateSettings: () => updateSettings,
  updateTask: () => updateTask,
  useStore: () => useStore,
  viewOptionsFor: () => viewOptionsFor
});
var import_react = __toESM(require_react());

// src/lib/sounds.ts
var BUILTIN_SOUNDS = [
  { id: "pop", name: "Pop", notes: [[880, 0, 0.08, "sine", 0.5], [1320, 0.05, 0.08, "sine", 0.3]] },
  { id: "chime", name: "Chime", notes: [[1046.5, 0, 0.6, "sine"], [1568, 0.08, 0.7, "sine", 0.4]] },
  { id: "ding", name: "Ding", notes: [[1760, 0, 0.5, "triangle", 0.5]] },
  { id: "bubble", name: "Bubble", notes: [[500, 0, 0.06, "sine"], [700, 0.06, 0.06, "sine"], [1e3, 0.12, 0.1, "sine"]] },
  { id: "click", name: "Soft click", notes: [[2400, 0, 0.03, "square", 0.15]] },
  { id: "coin", name: "Coin", notes: [[988, 0, 0.08, "square", 0.25], [1319, 0.08, 0.35, "square", 0.25]] },
  { id: "marimba", name: "Marimba", notes: [[523.3, 0, 0.25, "sine"], [784, 0.1, 0.3, "sine"]] },
  { id: "success", name: "Success", notes: [[523.3, 0, 0.12, "triangle"], [659.3, 0.12, 0.12, "triangle"], [784, 0.24, 0.3, "triangle"]] },
  { id: "fanfare", name: "Fanfare", notes: [[523.3, 0, 0.15, "sawtooth", 0.2], [659.3, 0.15, 0.15, "sawtooth", 0.2], [784, 0.3, 0.15, "sawtooth", 0.2], [1046.5, 0.45, 0.6, "sawtooth", 0.25]] },
  { id: "trophy", name: "Trophy", notes: [[784, 0, 0.15, "triangle"], [784, 0.17, 0.1, "triangle"], [1046.5, 0.3, 0.2, "triangle"], [1318.5, 0.5, 0.2, "triangle"], [1568, 0.7, 0.7, "triangle"]] },
  { id: "levelup", name: "Level up", notes: [[392, 0, 0.1, "square", 0.2], [523.3, 0.1, 0.1, "square", 0.2], [659.3, 0.2, 0.1, "square", 0.2], [784, 0.3, 0.1, "square", 0.2], [1046.5, 0.4, 0.4, "square", 0.2]] },
  { id: "bell", name: "Bell", notes: [[880, 0, 1.2, "sine", 0.5], [1760, 0, 0.8, "sine", 0.2], [2640, 0, 0.4, "sine", 0.1]] }
];
var ctx = null;
var current = null;
function playSound(ref, volume = 0.8) {
  try {
    if (ref.kind === "none") return;
    const playUrl = (url) => {
      current?.pause();
      current = new Audio(url);
      current.volume = Math.max(0, Math.min(1, volume));
      void current.play().catch(() => void 0);
    };
    if (ref.kind === "custom") return playUrl(ref.dataUrl);
    const def = BUILTIN_SOUNDS.find((s) => s.id === ref.id);
    if (!def) return;
    ctx ?? (ctx = new AudioContext());
    if (ctx.state === "suspended") void ctx.resume();
    const t0 = ctx.currentTime + 0.01;
    for (const [freq, start, dur, type = "sine", g = 0.4] of def.notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(1e-4, t0 + start);
      gain.gain.exponentialRampToValueAtTime(g * volume, t0 + start + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-4, t0 + start + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0 + start);
      osc.stop(t0 + start + dur + 0.05);
    }
  } catch {
  }
}

// src/store.ts
var uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
var COLORS = [
  { name: "Grey", hex: "#8a8f98" },
  { name: "Red", hex: "#e5484d" },
  { name: "Orange", hex: "#f76b15" },
  { name: "Amber", hex: "#ffb224" },
  { name: "Lime", hex: "#99d52a" },
  { name: "Green", hex: "#30a46c" },
  { name: "Teal", hex: "#12a594" },
  { name: "Cyan", hex: "#05a2c2" },
  { name: "Blue", hex: "#0090ff" },
  { name: "Indigo", hex: "#4f46e5" },
  { name: "Violet", hex: "#8e4ec6" },
  { name: "Pink", hex: "#e93d82" },
  { name: "Brown", hex: "#a07553" },
  { name: "Slate", hex: "#475569" }
];
var DEFAULT_SETTINGS = {
  theme: "speakopat",
  darkMode: "auto",
  homeView: "today",
  startOfWeek: 1,
  nextWeekDay: 1,
  weekendDay: 6,
  smartDates: true,
  resetSubtasks: true,
  showCounts: true,
  swipeRight: "complete",
  swipeLeft: "schedule",
  soundsOn: true,
  soundVolume: 0.8,
  completeSound: { kind: "builtin", id: "marimba" },
  dailyGoalSound: { kind: "builtin", id: "fanfare" },
  weeklyGoalSound: { kind: "builtin", id: "trophy" },
  pointsOn: true,
  dailyGoal: 5,
  weeklyGoal: 25,
  daysOff: [0, 6],
  vacation: false,
  celebrations: true,
  notificationsOn: true,
  defaultReminderBefore: 0,
  dailyReviewOn: false,
  dailyReviewTime: "20:00"
};
var DEFAULT_VIEW = { layout: "list", groupBy: "none", sortBy: "manual", sortDir: "asc", showCompleted: false };
function initialState() {
  const inbox = { id: "inbox", name: "Inbox", color: "#8a8f98", parentId: null, order: 0, favorite: false, archived: false, isInbox: true, comments: [] };
  const t = today();
  const mk = (content, extra = {}, i = 0) => ({
    id: `welcome-${i}`,
    content,
    description: "",
    projectId: "inbox",
    sectionId: null,
    parentId: null,
    order: i,
    priority: 4,
    labels: [],
    due: null,
    deadline: null,
    duration: null,
    reminders: [],
    comments: [],
    completed: false,
    completedAt: null,
    createdAt: Date.now(),
    ...extra
  });
  return {
    version: 1,
    device: uid(),
    tasks: [
      mk("Welcome to your Speakopat to-do list 🐾", { due: { date: t, time: null, recurrence: null }, priority: 1, description: "Tap a task to open its details: sub-tasks, comments, files, reminders and more." }, 0),
      mk('Try Quick Add: "Gym every mon, wed 7am #Inbox @health p2 for 1h" (Turkish works too: "yarın 17:00 ödev")', { due: { date: t, time: null, recurrence: null } }, 1),
      mk("Pick your completion and daily-goal sounds in Settings → Sounds", { due: { date: addDays(t, 1), time: null, recurrence: null }, priority: 2 }, 2)
    ],
    projects: [inbox],
    sections: [],
    labels: [],
    filters: [
      { id: "filter-p1", name: "Priority 1", query: "p1", color: "#e5484d", favorite: false, order: 0 },
      { id: "filter-today", name: "Overdue or today", query: "today | overdue", color: "#f76b15", favorite: false, order: 1 }
    ],
    activity: [],
    completions: {},
    goalHit: {},
    points: 0,
    pointsLog: [],
    viewOptions: {},
    settings: DEFAULT_SETTINGS
  };
}
var DB = "speakopat-todo";
var STORE = "kv";
function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
var owner = "guest";
var currentOwner = () => owner;
async function load(who = owner) {
  try {
    const db = await idb();
    return await new Promise((res) => {
      const r = db.transaction(STORE).objectStore(STORE).get(`state:${who}`);
      r.onsuccess = () => res(r.result ?? null);
      r.onerror = () => res(null);
    });
  } catch {
    return null;
  }
}
var saveTimer;
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(async () => {
    saveTimer = void 0;
    await saveNow();
  }, 250);
}
async function saveNow() {
  try {
    const db = await idb();
    db.transaction(STORE, "readwrite").objectStore(STORE).put(state, `state:${owner}`);
  } catch (e) {
    console.warn("to-do: not saved on this device", e);
  }
}
function flush() {
  if (saveTimer === void 0) return;
  clearTimeout(saveTimer);
  saveTimer = void 0;
  void saveNow();
}
async function forget(who) {
  const db = await idb();
  await new Promise((res, rej) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(`state:${who}`);
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
  });
}
var state = initialState();
var ready = false;
var listeners = /* @__PURE__ */ new Set();
var undoStack = [];
function emit() {
  listeners.forEach((l) => l());
}
function set(next, undoLabel) {
  if (undoLabel) {
    undoStack.push({ label: undoLabel, state });
    if (undoStack.length > 30) undoStack.shift();
  }
  state = { ...next, ...stampDiff(state, next) };
  scheduleSave();
  emit();
}
function applyRemote(next) {
  state = next;
  undoStack.length = 0;
  scheduleSave();
  emit();
}
function getState() {
  return state;
}
function subscribe(l) {
  listeners.add(l);
  return () => void listeners.delete(l);
}
function useStore() {
  return (0, import_react.useSyncExternalStore)(subscribe, () => state);
}
async function initStore(who = "guest") {
  owner = who;
  const saved = await load();
  if (saved?.version === 1) {
    state = { ...initialState(), ...saved, settings: { ...DEFAULT_SETTINGS, ...saved.settings } };
  }
  ready = true;
  emit();
}
var isReady = () => ready;
var uiListeners = /* @__PURE__ */ new Set();
function onUi(fn) {
  uiListeners.add(fn);
  return () => void uiListeners.delete(fn);
}
function ui(e) {
  uiListeners.forEach((l) => l(e));
}
function toast(text, undo2 = false) {
  ui({ type: "toast", text, undo: undo2 });
}
function undo() {
  const prev = undoStack.pop();
  if (!prev) return;
  const next = { ...prev.state, stamps: state.stamps, tombs: state.tombs, counts: state.counts };
  state = { ...next, ...stampDiff(state, next) };
  scheduleSave();
  emit();
  ui({ type: "toast", text: `Undone: ${prev.label}` });
}
function log(s, type, text, projectId, taskId) {
  const a = { id: uid(), at: Date.now(), type, text, projectId, taskId };
  return [a, ...s.activity].slice(0, 5e3);
}
function newTask(partial) {
  const s = state;
  const projectId = partial.projectId ?? "inbox";
  const siblings = s.tasks.filter((t) => t.projectId === projectId && t.parentId === (partial.parentId ?? null));
  const reminders = partial.reminders ?? (partial.due?.time && s.settings.defaultReminderBefore >= 0 ? [{ id: uid(), before: s.settings.defaultReminderBefore }] : []);
  return {
    id: uid(),
    content: "",
    description: "",
    projectId,
    sectionId: null,
    parentId: null,
    order: siblings.length ? Math.max(...siblings.map((t) => t.order)) + 1 : 0,
    priority: 4,
    labels: [],
    due: null,
    deadline: null,
    duration: null,
    comments: [],
    completed: false,
    completedAt: null,
    createdAt: Date.now(),
    ...partial,
    reminders
  };
}
function addTask(partial) {
  const t = newTask(partial);
  let labels = state.labels;
  for (const name of t.labels) {
    if (!labels.some((l) => l.name.toLowerCase() === name.toLowerCase()))
      labels = [...labels, { id: uid(), name, color: "#8a8f98", favorite: false, order: labels.length }];
  }
  set({ ...state, tasks: [...state.tasks, t], labels, activity: log(state, "added", t.content, t.projectId, t.id) }, "add task");
  return t;
}
function updateTask(id, patch, silent = false) {
  const before = state.tasks.find((t) => t.id === id);
  if (!before) return;
  let tasks = state.tasks.map((t) => t.id === id ? { ...t, ...patch } : t);
  if (patch.projectId && patch.projectId !== before.projectId) {
    const ids = descendants(id, tasks);
    tasks = tasks.map((t) => ids.has(t.id) ? { ...t, projectId: patch.projectId, sectionId: patch.sectionId ?? null } : t);
  }
  set({ ...state, tasks, activity: silent ? state.activity : log(state, "updated", before.content, before.projectId, id) }, "edit task");
}
function descendants(id, tasks = state.tasks) {
  const out = /* @__PURE__ */ new Set();
  const walk = (pid) => tasks.filter((t) => t.parentId === pid).forEach((t) => (out.add(t.id), walk(t.id)));
  walk(id);
  return out;
}
function deleteTask(id) {
  const t = state.tasks.find((x) => x.id === id);
  if (!t) return;
  const ids = descendants(id);
  ids.add(id);
  set({ ...state, tasks: state.tasks.filter((x) => !ids.has(x.id)), activity: log(state, "deleted", t.content, t.projectId, id) }, "delete task");
  toast("Task deleted", true);
}
function duplicateTask(id) {
  const src = state.tasks.find((x) => x.id === id);
  if (!src) return;
  const map = /* @__PURE__ */ new Map();
  const ids = [id, ...descendants(id)];
  ids.forEach((x) => map.set(x, uid()));
  const copies = state.tasks.filter((t) => ids.includes(t.id)).map((t) => ({ ...t, id: map.get(t.id), parentId: t.parentId && map.has(t.parentId) ? map.get(t.parentId) : t.parentId, createdAt: Date.now(), order: t.id === id ? t.order + 0.5 : t.order }));
  set({ ...state, tasks: [...state.tasks, ...copies] }, "duplicate task");
}
function countWeek(completions, s) {
  const sow = startOfWeek(today(), s.startOfWeek);
  let n = 0;
  for (let i = 0; i < 7; i++) n += completions[addDays(sow, i)] ?? 0;
  return n;
}
function completeTask(id) {
  const s = state;
  const task = s.tasks.find((t) => t.id === id);
  if (!task || task.completed) return;
  const now = Date.now();
  const d = today();
  let tasks = s.tasks;
  const rule = task.due?.recurrence ? parseRule(task.due.recurrence) : null;
  if (rule && task.due) {
    const next = nextOccurrence(rule, task.due.date);
    const subs = descendants(id);
    tasks = tasks.map((t) => {
      if (t.id === id) return { ...t, due: { ...task.due, date: next }, reminders: t.reminders.filter((r) => r.at === void 0) };
      if (s.settings.resetSubtasks && subs.has(t.id)) return { ...t, completed: false, completedAt: null };
      return t;
    });
  } else {
    const subs = descendants(id);
    tasks = tasks.map((t) => t.id === id || subs.has(t.id) && !t.completed ? { ...t, completed: true, completedAt: now } : t);
  }
  const completions = { ...s.completions, [d]: (s.completions[d] ?? 0) + 1 };
  let points = s.points;
  const pointsLog = [...s.pointsLog];
  const goalHit = { ...s.goalHit };
  const st = s.settings;
  if (st.pointsOn) {
    const pts = 5 - task.priority + 1;
    points += pts;
    pointsLog.unshift({ date: d, delta: pts, reason: "Completed a task" });
  }
  let event = null;
  if (st.dailyGoal > 0 && completions[d] >= st.dailyGoal && !goalHit[d]) {
    goalHit[d] = true;
    if (st.pointsOn) {
      points += 10;
      pointsLog.unshift({ date: d, delta: 10, reason: "Daily goal reached" });
    }
    event = { type: "celebrate", kind: "daily", count: completions[d] };
  }
  const wk = "w" + startOfWeek(d, st.startOfWeek);
  const weekCount = countWeek(completions, st);
  if (st.weeklyGoal > 0 && weekCount >= st.weeklyGoal && !goalHit[wk]) {
    goalHit[wk] = true;
    if (st.pointsOn) {
      points += 30;
      pointsLog.unshift({ date: d, delta: 30, reason: "Weekly goal reached" });
    }
    event = { type: "celebrate", kind: "weekly", count: weekCount };
  }
  set({ ...s, tasks, completions, points, pointsLog: pointsLog.slice(0, 1e3), goalHit, activity: log(s, "completed", task.content, task.projectId, id) }, "complete task");
  if (st.soundsOn) {
    if (event?.type === "celebrate") playSound(event.kind === "daily" ? st.dailyGoalSound : st.weeklyGoalSound, st.soundVolume);
    else playSound(st.completeSound, st.soundVolume);
  }
  if (event) ui(event);
  toast(rule ? `Completed — next: ${tasks.find((t) => t.id === id)?.due?.date}` : "1 task completed", true);
}
function uncompleteTask(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;
  const ids = /* @__PURE__ */ new Set([id]);
  let p = task.parentId;
  while (p) {
    ids.add(p);
    p = state.tasks.find((t) => t.id === p)?.parentId ?? null;
  }
  const completions = { ...state.completions };
  const goalHit = { ...state.goalHit };
  let points = state.points;
  let pointsLog = state.pointsLog;
  if (task.completed && task.completedAt) {
    if (state.settings.pointsOn) {
      const pts = Math.min(points, 5 - task.priority + 1);
      points -= pts;
      pointsLog = [{ date: today(), delta: -pts, reason: "Reopened a task" }, ...pointsLog].slice(0, 1e3);
    }
    const day = toISO(new Date(task.completedAt));
    completions[day] = Math.max(0, (completions[day] ?? 0) - 1);
    if (completions[day] < state.settings.dailyGoal) delete goalHit[day];
    const wk = "w" + startOfWeek(day, state.settings.startOfWeek);
    if (countWeek(completions, state.settings) < state.settings.weeklyGoal) delete goalHit[wk];
  }
  set({ ...state, completions, goalHit, points, pointsLog, tasks: state.tasks.map((t) => ids.has(t.id) ? { ...t, completed: false, completedAt: null } : t), activity: log(state, "uncompleted", task.content, task.projectId, id) }, "reopen task");
}
function toggleTask(id) {
  const t = state.tasks.find((x) => x.id === id);
  if (t?.completed) uncompleteTask(id);
  else completeTask(id);
}
function moveTaskTo(id, target) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task || id === target.beforeId) return;
  const parentId = target.parentId ?? null;
  if (parentId && (parentId === id || descendants(id).has(parentId))) return;
  const siblings = state.tasks.filter((t) => t.id !== id && t.projectId === target.projectId && t.sectionId === target.sectionId && t.parentId === parentId).sort((a, b) => a.order - b.order);
  const idx = target.beforeId ? siblings.findIndex((t) => t.id === target.beforeId) : -1;
  const ordered = [...siblings];
  ordered.splice(idx < 0 ? ordered.length : idx, 0, task);
  const orders = new Map(ordered.map((t, i) => [t.id, i]));
  const subs = descendants(id);
  set({
    ...state,
    tasks: state.tasks.map((t) => {
      if (t.id === id) return { ...t, projectId: target.projectId, sectionId: target.sectionId, parentId, order: orders.get(t.id), ...target.due !== void 0 ? { due: target.due } : {} };
      if (subs.has(t.id)) return { ...t, projectId: target.projectId, sectionId: target.sectionId };
      return orders.has(t.id) ? { ...t, order: orders.get(t.id) } : t;
    })
  }, "move task");
}
function addComment(taskId, projectId, c) {
  const comment = { ...c, id: uid(), createdAt: Date.now() };
  if (taskId) {
    const t = state.tasks.find((x) => x.id === taskId);
    set({ ...state, tasks: state.tasks.map((x) => x.id === taskId ? { ...x, comments: [...x.comments, comment] } : x), activity: log(state, "commented", t?.content ?? "", t?.projectId ?? null, taskId) });
  } else if (projectId) {
    set({ ...state, projects: state.projects.map((p) => p.id === projectId ? { ...p, comments: [...p.comments, comment] } : p) });
  }
}
function deleteComment(taskId, projectId, commentId) {
  if (taskId) set({ ...state, tasks: state.tasks.map((x) => x.id === taskId ? { ...x, comments: x.comments.filter((c) => c.id !== commentId) } : x) }, "delete comment");
  else if (projectId) set({ ...state, projects: state.projects.map((p) => p.id === projectId ? { ...p, comments: p.comments.filter((c) => c.id !== commentId) } : p) }, "delete comment");
}
function addProject(p) {
  const proj = { id: uid(), name: "New project", color: "#4f46e5", parentId: null, order: state.projects.length, favorite: false, archived: false, comments: [], ...p };
  set({ ...state, projects: [...state.projects, proj], activity: log(state, "project_added", proj.name, proj.id, null) }, "add project");
  return proj;
}
function updateProject(id, patch) {
  set({ ...state, projects: state.projects.map((p) => p.id === id ? { ...p, ...patch } : p), activity: patch.archived ? log(state, "project_archived", state.projects.find((p) => p.id === id)?.name ?? "", id, null) : state.activity }, "edit project");
}
function projectDescendants(id) {
  const out = /* @__PURE__ */ new Set();
  const walk = (pid) => state.projects.filter((p) => p.parentId === pid).forEach((p) => (out.add(p.id), walk(p.id)));
  walk(id);
  return out;
}
function deleteProject(id) {
  const ids = projectDescendants(id);
  ids.add(id);
  const name = state.projects.find((p) => p.id === id)?.name ?? "";
  set({
    ...state,
    projects: state.projects.filter((p) => !ids.has(p.id)),
    sections: state.sections.filter((s) => !ids.has(s.projectId)),
    tasks: state.tasks.filter((t) => !ids.has(t.projectId)),
    activity: log(state, "project_deleted", name, null, null)
  }, "delete project");
  toast("Project deleted", true);
}
function addSection(projectId, name, beforeOrder) {
  const order = beforeOrder ?? state.sections.filter((s) => s.projectId === projectId).length;
  const sec = { id: uid(), projectId, name, order };
  set({ ...state, sections: [...state.sections, sec] }, "add section");
  return sec;
}
function updateSection(id, patch) {
  set({ ...state, sections: state.sections.map((s) => s.id === id ? { ...s, ...patch } : s) }, "edit section");
}
function deleteSection(id) {
  set({ ...state, sections: state.sections.filter((s) => s.id !== id), tasks: state.tasks.filter((t) => t.sectionId !== id) }, "delete section");
}
function addLabel(p) {
  const l = { id: uid(), name: "label", color: "#8a8f98", favorite: false, order: state.labels.length, ...p };
  set({ ...state, labels: [...state.labels, l] }, "add label");
  return l;
}
function updateLabel(id, patch) {
  const old = state.labels.find((l) => l.id === id);
  let tasks = state.tasks;
  if (old && patch.name && patch.name !== old.name) tasks = tasks.map((t) => ({ ...t, labels: t.labels.map((n) => n === old.name ? patch.name : n) }));
  set({ ...state, tasks, labels: state.labels.map((l) => l.id === id ? { ...l, ...patch } : l) }, "edit label");
}
function deleteLabel(id) {
  const old = state.labels.find((l) => l.id === id);
  set({ ...state, labels: state.labels.filter((l) => l.id !== id), tasks: state.tasks.map((t) => ({ ...t, labels: t.labels.filter((n) => n !== old?.name) })) }, "delete label");
}
function addFilter(p) {
  const f = { id: uid(), name: "Filter", query: "today", color: "#4f46e5", favorite: false, order: state.filters.length, ...p };
  set({ ...state, filters: [...state.filters, f] }, "add filter");
  return f;
}
function updateFilter(id, patch) {
  set({ ...state, filters: state.filters.map((f) => f.id === id ? { ...f, ...patch } : f) }, "edit filter");
}
function deleteFilter(id) {
  set({ ...state, filters: state.filters.filter((f) => f.id !== id) }, "delete filter");
}
function updateSettings(patch) {
  const goalHit = { ...state.goalHit };
  if (patch.dailyGoal !== void 0 && patch.dailyGoal !== state.settings.dailyGoal) delete goalHit[today()];
  if (patch.weeklyGoal !== void 0 && patch.weeklyGoal !== state.settings.weeklyGoal) delete goalHit["w" + startOfWeek(today(), state.settings.startOfWeek)];
  set({ ...state, goalHit, settings: { ...state.settings, ...patch } });
}
function viewOptionsFor(key) {
  return { ...DEFAULT_VIEW, ...state.viewOptions[key] ?? {} };
}
function setViewOptions(key, patch) {
  set({ ...state, viewOptions: { ...state.viewOptions, [key]: { ...viewOptionsFor(key), ...patch } } });
}
function exportAll() {
  return JSON.stringify(state, null, 1);
}
function importAll(json) {
  const data = readBackup(json);
  if (!data) throw new Error("This is not a to-do backup file");
  set({ ...initialState(), ...data, device: state.device, stamps: state.stamps, tombs: state.tombs, counts: state.counts, settings: { ...DEFAULT_SETTINGS, ...data.settings } }, "import backup");
}
function readBackup(json) {
  let d;
  try {
    d = JSON.parse(json);
  } catch {
    return null;
  }
  if (d?.version !== 1 || !Array.isArray(d.tasks) || !Array.isArray(d.projects)) return null;
  const { karma, karmaLog, ...rest } = d;
  const { karmaOn, ...settings } = d.settings ?? {};
  for (const [k, id] of [["completeSound", "marimba"], ["dailyGoalSound", "fanfare"]])
    if (settings[k]?.kind === "builtin" && /^(my-|todoist)/.test(settings[k].id)) settings[k] = { kind: "builtin", id };
  return { ...rest, points: d.points ?? karma ?? 0, pointsLog: d.pointsLog ?? karmaLog ?? [], settings: { pointsOn: karmaOn ?? true, ...settings } };
}
function importTemplate(json) {
  const tpl = JSON.parse(json);
  if (!tpl.project || !Array.isArray(tpl.tasks)) throw new Error("This is not a project template");
  const map = /* @__PURE__ */ new Map();
  const newId = (old) => map.has(old) ? map.get(old) : (map.set(old, uid()), map.get(old));
  const project = { ...tpl.project, id: newId(tpl.project.id), isInbox: false, parentId: null, order: state.projects.length, comments: [] };
  const sections = tpl.sections.map((s) => ({ ...s, id: newId(s.id), projectId: project.id }));
  const tasks = tpl.tasks.map((t) => ({ ...t, id: newId(t.id), projectId: project.id, sectionId: t.sectionId ? newId(t.sectionId) : null, parentId: t.parentId ? newId(t.parentId) : null, completed: false, completedAt: null, createdAt: Date.now() }));
  set({ ...state, projects: [...state.projects, project], sections: [...state.sections, ...sections], tasks: [...state.tasks, ...tasks] }, "import template");
  return project;
}
function exportTemplate(projectId) {
  const project = state.projects.find((p) => p.id === projectId);
  return JSON.stringify({ project, sections: state.sections.filter((s) => s.projectId === projectId), tasks: state.tasks.filter((t) => t.projectId === projectId && !t.completed) }, null, 1);
}
function exportCsv(projectId) {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const secs = new Map(state.sections.map((s) => [s.id, s.name]));
  const rows = [["Task", "Description", "Section", "Priority", "Due date", "Due time", "Recurrence", "Deadline", "Duration (min)", "Labels", "Completed"]];
  for (const t of state.tasks.filter((x) => x.projectId === projectId))
    rows.push([t.content, t.description, t.sectionId ? secs.get(t.sectionId) ?? "" : "", `P${t.priority}`, t.due?.date ?? "", t.due?.time ?? "", t.due?.recurrence ?? "", t.deadline ?? "", String(t.duration ?? ""), t.labels.join(" "), t.completed ? "yes" : ""]);
  return rows.map((r) => r.map(esc).join(",")).join("\r\n");
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  LEVELS,
  addDays,
  addMonths,
  compileFilter,
  extractDate,
  firstOccurrence,
  forCloud,
  levelFor,
  merge,
  needsPush,
  nextOccurrence,
  parseDateInput,
  parseQuickAdd,
  parseRule,
  stampDiff,
  store,
  streaks,
  today,
  weekday
});
