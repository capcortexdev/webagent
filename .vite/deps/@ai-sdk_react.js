import {
  require_react
} from "./chunk-IKAKWU55.js";
import {
  AbstractChat,
  AbstractRealtimeSession,
  DefaultChatTransport,
  asSchema,
  callCompletionApi,
  isAbortError,
  isDeepEqualData,
  isJSONObject,
  normalizeHeaders,
  parsePartialJson,
  resolve,
  safeValidateTypes,
  secureJsonParse
} from "./chunk-CBZINZAF.js";
import {
  __commonJS,
  __privateAdd,
  __privateGet,
  __privateSet,
  __toESM
} from "./chunk-ILHRZGIS.js";

// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js
var require_use_sync_external_store_shim_development = __commonJS({
  "node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js"(exports) {
    "use strict";
    (function() {
      function is(x, y) {
        return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
      }
      function useSyncExternalStore$2(subscribe, getSnapshot) {
        didWarnOld18Alpha || void 0 === React4.startTransition || (didWarnOld18Alpha = true, console.error(
          "You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."
        ));
        var value = getSnapshot();
        if (!didWarnUncachedGetSnapshot) {
          var cachedValue = getSnapshot();
          objectIs(value, cachedValue) || (console.error(
            "The result of getSnapshot should be cached to avoid an infinite loop"
          ), didWarnUncachedGetSnapshot = true);
        }
        cachedValue = useState2({
          inst: { value, getSnapshot }
        });
        var inst = cachedValue[0].inst, forceUpdate = cachedValue[1];
        useLayoutEffect3(
          function() {
            inst.value = value;
            inst.getSnapshot = getSnapshot;
            checkIfSnapshotChanged(inst) && forceUpdate({ inst });
          },
          [subscribe, value, getSnapshot]
        );
        useEffect3(
          function() {
            checkIfSnapshotChanged(inst) && forceUpdate({ inst });
            return subscribe(function() {
              checkIfSnapshotChanged(inst) && forceUpdate({ inst });
            });
          },
          [subscribe]
        );
        useDebugValue2(value);
        return value;
      }
      function checkIfSnapshotChanged(inst) {
        var latestGetSnapshot = inst.getSnapshot;
        inst = inst.value;
        try {
          var nextValue = latestGetSnapshot();
          return !objectIs(inst, nextValue);
        } catch (error) {
          return true;
        }
      }
      function useSyncExternalStore$1(subscribe, getSnapshot) {
        return getSnapshot();
      }
      "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
      var React4 = require_react(), objectIs = "function" === typeof Object.is ? Object.is : is, useState2 = React4.useState, useEffect3 = React4.useEffect, useLayoutEffect3 = React4.useLayoutEffect, useDebugValue2 = React4.useDebugValue, didWarnOld18Alpha = false, didWarnUncachedGetSnapshot = false, shim = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
      exports.useSyncExternalStore = void 0 !== React4.useSyncExternalStore ? React4.useSyncExternalStore : shim;
      "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  }
});

// node_modules/use-sync-external-store/shim/index.js
var require_shim = __commonJS({
  "node_modules/use-sync-external-store/shim/index.js"(exports, module) {
    "use strict";
    if (false) {
      module.exports = null;
    } else {
      module.exports = require_use_sync_external_store_shim_development();
    }
  }
});

// node_modules/throttleit/index.js
var require_throttleit = __commonJS({
  "node_modules/throttleit/index.js"(exports, module) {
    function throttle2(function_, wait) {
      if (typeof function_ !== "function") {
        throw new TypeError(`Expected the first argument to be a \`function\`, got \`${typeof function_}\`.`);
      }
      let timeoutId;
      let lastCallTime = 0;
      return function throttled(...arguments_) {
        clearTimeout(timeoutId);
        const now = Date.now();
        const timeSinceLastCall = now - lastCallTime;
        const delayForNextCall = wait - timeSinceLastCall;
        if (delayForNextCall <= 0) {
          lastCallTime = now;
          function_.apply(this, arguments_);
        } else {
          timeoutId = setTimeout(() => {
            lastCallTime = Date.now();
            function_.apply(this, arguments_);
          }, delayForNextCall);
        }
      };
    }
    module.exports = throttle2;
  }
});

// node_modules/react/cjs/react-jsx-runtime.development.js
var require_react_jsx_runtime_development = __commonJS({
  "node_modules/react/cjs/react-jsx-runtime.development.js"(exports) {
    "use strict";
    (function() {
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
      function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
          $$typeof: REACT_ELEMENT_TYPE,
          type,
          key,
          props,
          _owner: owner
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
      function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children)
          if (isStaticChildren)
            if (isArrayImpl(children)) {
              for (isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)
                validateChildKeys(children[isStaticChildren]);
              Object.freeze && Object.freeze(children);
            } else
              console.error(
                "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
              );
          else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
          children = getComponentNameFromType(type);
          var keys = Object.keys(config).filter(function(k) {
            return "key" !== k;
          });
          isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
          didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error(
            'A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />',
            isStaticChildren,
            children,
            keys,
            children
          ), didWarnAboutKeySpread[children + isStaticChildren] = true);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
          maybeKey = {};
          for (var propName in config)
            "key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(
          maybeKey,
          "function" === typeof type ? type.displayName || type.name || "Unknown" : type
        );
        return ReactElement(
          type,
          children,
          maybeKey,
          getOwner(),
          debugStack,
          debugTask
        );
      }
      function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
      }
      function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
      }
      var React4 = require_react(), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React4.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
      };
      React4 = {
        react_stack_bottom_frame: function(callStackForError) {
          return callStackForError();
        }
      };
      var specialPropKeyWarningShown;
      var didWarnAboutElementRef = {};
      var unknownOwnerDebugStack = React4.react_stack_bottom_frame.bind(
        React4,
        UnknownOwner
      )();
      var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
      var didWarnAboutKeySpread = {};
      exports.Fragment = REACT_FRAGMENT_TYPE;
      exports.jsx = function(type, config, maybeKey) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
          var previousStackTraceLimit = Error.stackTraceLimit;
          Error.stackTraceLimit = 10;
          var debugStackDEV = Error("react-stack-top-frame");
          Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(
          type,
          config,
          maybeKey,
          false,
          debugStackDEV,
          trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
      exports.jsxs = function(type, config, maybeKey) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
          var previousStackTraceLimit = Error.stackTraceLimit;
          Error.stackTraceLimit = 10;
          var debugStackDEV = Error("react-stack-top-frame");
          Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(
          type,
          config,
          maybeKey,
          true,
          debugStackDEV,
          trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
    })();
  }
});

// node_modules/react/jsx-runtime.js
var require_jsx_runtime = __commonJS({
  "node_modules/react/jsx-runtime.js"(exports, module) {
    "use strict";
    if (false) {
      module.exports = null;
    } else {
      module.exports = require_react_jsx_runtime_development();
    }
  }
});

// node_modules/@ai-sdk/react/dist/index.js
var import_react4 = __toESM(require_react());

// node_modules/swr/dist/use-swr-emll9s78.mjs
var import_react3 = __toESM(require_react(), 1);
var import_shim = __toESM(require_shim(), 1);

// node_modules/swr/dist/config-context-ext53wcz.mjs
var import_react = __toESM(require_react(), 1);

// node_modules/dequal/lite/index.mjs
var has = Object.prototype.hasOwnProperty;
function dequal(foo, bar) {
  var ctor, len;
  if (foo === bar) return true;
  if (foo && bar && (ctor = foo.constructor) === bar.constructor) {
    if (ctor === Date) return foo.getTime() === bar.getTime();
    if (ctor === RegExp) return foo.toString() === bar.toString();
    if (ctor === Array) {
      if ((len = foo.length) === bar.length) {
        while (len-- && dequal(foo[len], bar[len])) ;
      }
      return len === -1;
    }
    if (!ctor || typeof foo === "object") {
      len = 0;
      for (ctor in foo) {
        if (has.call(foo, ctor) && ++len && !has.call(bar, ctor)) return false;
        if (!(ctor in bar) || !dequal(foo[ctor], bar[ctor])) return false;
      }
      return Object.keys(bar).length === len;
    }
  }
  return foo !== foo && bar !== bar;
}

// node_modules/swr/dist/config-context-ext53wcz.mjs
var FOCUS_EVENT = 0;
var RECONNECT_EVENT = 1;
var MUTATE_EVENT = 2;
var ERROR_REVALIDATE_EVENT = 3;
var UNLOAD_EVENT = 4;
var SWRGlobalState = /* @__PURE__ */ new WeakMap();
var noop = () => {
};
var UNDEFINED = (
  /*#__NOINLINE__*/
  noop()
);
var OBJECT = Object;
var isUndefined = (v) => v === UNDEFINED;
var isFunction = (v) => typeof v == "function";
var mergeObjects = (a, b) => ({
  ...a,
  ...b
});
var isPromiseLike = (x) => isFunction(x.then);
var EMPTY_CACHE = {};
var INITIAL_CACHE = {};
var STR_UNDEFINED = "undefined";
var isWindowDefined = typeof window != STR_UNDEFINED;
var isDocumentDefined = typeof document != STR_UNDEFINED;
var isLegacyDeno = isWindowDefined && "Deno" in window;
var hasRequestAnimationFrame = () => isWindowDefined && typeof window["requestAnimationFrame"] != STR_UNDEFINED;
var createCacheHelper = (cache2, key) => {
  const state = SWRGlobalState.get(cache2);
  return [
    // Getter
    () => !isUndefined(key) && cache2.get(key) || EMPTY_CACHE,
    // Setter
    (info) => {
      if (!isUndefined(key)) {
        const prev = cache2.get(key);
        if (!(key in INITIAL_CACHE)) {
          INITIAL_CACHE[key] = prev;
        }
        state[5](key, mergeObjects(prev, info), prev || EMPTY_CACHE);
      }
    },
    // Subscriber
    state[6],
    // Get server cache snapshot
    () => {
      if (!isUndefined(key)) {
        if (key in INITIAL_CACHE) return INITIAL_CACHE[key];
      }
      return !isUndefined(key) && cache2.get(key) || EMPTY_CACHE;
    }
  ];
};
var online = true;
var isOnline = () => online;
var [onWindowEvent, offWindowEvent] = isWindowDefined && window.addEventListener ? [
  window.addEventListener.bind(window),
  window.removeEventListener.bind(window)
] : [
  noop,
  noop
];
var isVisible = () => {
  const visibilityState = isDocumentDefined && document.visibilityState;
  return isUndefined(visibilityState) || visibilityState !== "hidden";
};
var initFocus = (callback) => {
  if (isDocumentDefined) {
    document.addEventListener("visibilitychange", callback);
  }
  onWindowEvent("focus", callback);
  return () => {
    if (isDocumentDefined) {
      document.removeEventListener("visibilitychange", callback);
    }
    offWindowEvent("focus", callback);
  };
};
var initReconnect = (callback) => {
  const onOnline = () => {
    online = true;
    callback();
  };
  const onOffline = () => {
    online = false;
  };
  onWindowEvent("online", onOnline);
  onWindowEvent("offline", onOffline);
  return () => {
    offWindowEvent("online", onOnline);
    offWindowEvent("offline", onOffline);
  };
};
var preset = {
  isOnline,
  isVisible
};
var defaultConfigOptions = {
  initFocus,
  initReconnect
};
var IS_REACT_LEGACY = !import_react.default.useId;
var IS_SERVER = !isWindowDefined || isLegacyDeno;
var rAF = (f) => hasRequestAnimationFrame() ? window["requestAnimationFrame"](f) : setTimeout(f, 1);
var useIsomorphicLayoutEffect = IS_SERVER ? import_react.useEffect : import_react.useLayoutEffect;
var navigatorConnection = typeof navigator !== "undefined" && navigator.connection;
var slowConnection = !IS_SERVER && navigatorConnection && ([
  "slow-2g",
  "2g"
].includes(navigatorConnection.effectiveType) || navigatorConnection.saveData);
var table = /* @__PURE__ */ new WeakMap();
var getTypeName = (value) => OBJECT.prototype.toString.call(value);
var isObjectTypeName = (typeName, type) => typeName === `[object ${type}]`;
var counter = 0;
var stableHash = (arg) => {
  const type = typeof arg;
  const typeName = getTypeName(arg);
  const isDate = isObjectTypeName(typeName, "Date");
  const isRegex = isObjectTypeName(typeName, "RegExp");
  const isPlainObject = isObjectTypeName(typeName, "Object");
  let result;
  let index;
  if (OBJECT(arg) === arg && !isDate && !isRegex) {
    result = table.get(arg);
    if (result) return result;
    result = ++counter + "~";
    table.set(arg, result);
    if (Array.isArray(arg)) {
      result = "@";
      for (index = 0; index < arg.length; index++) {
        result += stableHash(arg[index]) + ",";
      }
      table.set(arg, result);
    }
    if (isPlainObject) {
      result = "#";
      const keys = OBJECT.keys(arg).sort();
      while (!isUndefined(index = keys.pop())) {
        if (!isUndefined(arg[index])) {
          result += index + ":" + stableHash(arg[index]) + ",";
        }
      }
      table.set(arg, result);
    }
  } else {
    result = isDate ? arg.toJSON() : type == "symbol" ? arg.toString() : type == "string" ? JSON.stringify(arg) : "" + arg;
  }
  return result;
};
var serialize = (key) => {
  if (isFunction(key)) {
    try {
      key = key();
    } catch (err) {
      key = "";
    }
  }
  const args = key;
  key = typeof key == "string" ? key : (Array.isArray(key) ? key.length : key) ? stableHash(key) : "";
  return [
    key,
    args
  ];
};
var __timestamp = 0;
var getTimestamp = () => ++__timestamp;
async function internalMutate(...args) {
  const [cache2, _key, _data, _opts] = args;
  const options = mergeObjects({
    populateCache: true,
    throwOnError: true
  }, typeof _opts === "boolean" ? {
    revalidate: _opts
  } : _opts || {});
  let populateCache = options.populateCache;
  const rollbackOnErrorOption = options.rollbackOnError;
  let optimisticData = options.optimisticData;
  const rollbackOnError = (error) => {
    return typeof rollbackOnErrorOption === "function" ? rollbackOnErrorOption(error) : rollbackOnErrorOption !== false;
  };
  const throwOnError = options.throwOnError;
  if (isFunction(_key)) {
    const keyFilter = _key;
    const matchedKeys = [];
    const it = cache2.keys();
    for (const key of it) {
      if (
        // Skip the special useSWRInfinite and useSWRSubscription keys.
        !/^\$(inf|sub)\$/.test(key) && keyFilter(cache2.get(key)._k)
      ) {
        matchedKeys.push(key);
      }
    }
    return Promise.all(matchedKeys.map(mutateByKey));
  }
  return mutateByKey(_key);
  async function mutateByKey(_k) {
    const [key] = serialize(_k);
    if (!key) return;
    const [get, set] = createCacheHelper(cache2, key);
    const [EVENT_REVALIDATORS, MUTATION, FETCH, PRELOAD] = SWRGlobalState.get(cache2);
    const startRevalidate = () => {
      const revalidators = EVENT_REVALIDATORS[key];
      const revalidate = isFunction(options.revalidate) ? options.revalidate(get().data, _k) : options.revalidate !== false;
      if (revalidate) {
        delete FETCH[key];
        delete PRELOAD[key];
        if (revalidators && revalidators[0]) {
          return revalidators[0](MUTATE_EVENT).then(() => get().data);
        }
      }
      return get().data;
    };
    if (args.length < 3) {
      return startRevalidate();
    }
    let data = _data;
    let error;
    let isError = false;
    const beforeMutationTs = getTimestamp();
    MUTATION[key] = [
      beforeMutationTs,
      0
    ];
    const hasOptimisticData = !isUndefined(optimisticData);
    const state = get();
    const displayedData = state.data;
    const currentData = state._c;
    const committedData = isUndefined(currentData) ? displayedData : currentData;
    if (hasOptimisticData) {
      optimisticData = isFunction(optimisticData) ? optimisticData(committedData, displayedData) : optimisticData;
      set({
        data: optimisticData,
        _c: committedData
      });
    }
    if (isFunction(data)) {
      try {
        data = data(committedData);
      } catch (err) {
        error = err;
        isError = true;
      }
    }
    if (data && isPromiseLike(data)) {
      data = await data.catch((err) => {
        error = err;
        isError = true;
      });
      if (beforeMutationTs !== MUTATION[key][0]) {
        if (isError) throw error;
        return data;
      } else if (isError && hasOptimisticData && rollbackOnError(error)) {
        populateCache = true;
        set({
          data: committedData,
          _c: UNDEFINED
        });
      }
    }
    if (populateCache) {
      if (!isError) {
        if (isFunction(populateCache)) {
          const populateCachedData = populateCache(data, committedData);
          set({
            data: populateCachedData,
            error: UNDEFINED,
            _c: UNDEFINED
          });
        } else {
          set({
            data,
            error: UNDEFINED,
            _c: UNDEFINED
          });
        }
      }
    }
    MUTATION[key][1] = getTimestamp();
    Promise.resolve(startRevalidate()).then(() => {
      set({
        _c: UNDEFINED
      });
    });
    if (isError) {
      if (throwOnError) throw error;
      return;
    }
    return data;
  }
}
var revalidateAllKeys = (revalidators, type) => {
  for (const key in revalidators) {
    if (revalidators[key][0]) revalidators[key][0](type);
  }
};
var initCache = (provider, options) => {
  if (!SWRGlobalState.has(provider)) {
    const opts = mergeObjects(defaultConfigOptions, options);
    const EVENT_REVALIDATORS = /* @__PURE__ */ Object.create(null);
    const mutate2 = internalMutate.bind(UNDEFINED, provider);
    let unmount = noop;
    const subscriptions = /* @__PURE__ */ Object.create(null);
    const subscribe = (key, callback) => {
      const subs = subscriptions[key] || [];
      subscriptions[key] = subs;
      subs.push(callback);
      return () => {
        const index = subs.indexOf(callback);
        if (index >= 0) {
          subs[index] = subs[subs.length - 1];
          subs.pop();
        }
      };
    };
    const setter = (key, value, prev) => {
      provider.set(key, value);
      const subs = subscriptions[key];
      if (subs) {
        for (const fn of subs) {
          fn(value, prev);
        }
      }
    };
    const unload2 = (unloadOptions) => {
      const state2 = SWRGlobalState.get(provider);
      const [, MUTATION, FETCH, PRELOAD] = state2;
      const ts = getTimestamp();
      state2[8]++;
      for (const key in FETCH) delete FETCH[key];
      for (const key in PRELOAD) delete PRELOAD[key];
      for (const key in MUTATION) MUTATION[key] = [
        ts,
        ts
      ];
      const emptyState = {};
      for (const key of [
        ...provider.keys()
      ]) {
        const prev = provider.get(key);
        provider.delete(key);
        const subs = subscriptions[key];
        if (subs) {
          for (const fn of subs) {
            fn(emptyState, prev);
          }
        }
      }
      const revalidate = !unloadOptions || unloadOptions.revalidate !== false;
      for (const key in EVENT_REVALIDATORS) {
        const revalidators = EVENT_REVALIDATORS[key];
        for (let i = 0; i < revalidators.length; i++) {
          revalidators[i](UNLOAD_EVENT, {
            revalidate: revalidate && !i
          });
        }
      }
    };
    const initProvider = () => {
      if (!SWRGlobalState.has(provider)) {
        SWRGlobalState.set(provider, [
          EVENT_REVALIDATORS,
          /* @__PURE__ */ Object.create(null),
          /* @__PURE__ */ Object.create(null),
          /* @__PURE__ */ Object.create(null),
          mutate2,
          setter,
          subscribe,
          unload2,
          0
        ]);
        if (!IS_SERVER) {
          const releaseFocus = opts.initFocus(setTimeout.bind(UNDEFINED, revalidateAllKeys.bind(UNDEFINED, EVENT_REVALIDATORS, FOCUS_EVENT)));
          const releaseReconnect = opts.initReconnect(setTimeout.bind(UNDEFINED, revalidateAllKeys.bind(UNDEFINED, EVENT_REVALIDATORS, RECONNECT_EVENT)));
          unmount = () => {
            releaseFocus && releaseFocus();
            releaseReconnect && releaseReconnect();
            SWRGlobalState.delete(provider);
          };
        }
      }
    };
    initProvider();
    return [
      provider,
      mutate2,
      initProvider,
      unmount,
      unload2
    ];
  }
  const state = SWRGlobalState.get(provider);
  return [
    provider,
    state[4],
    UNDEFINED,
    UNDEFINED,
    state[7]
  ];
};
var onErrorRetry = (_, __, config, revalidate, opts) => {
  const maxRetryCount = config.errorRetryCount;
  const currentRetryCount = opts.retryCount;
  const timeout = ~~((Math.random() + 0.5) * (1 << (currentRetryCount < 8 ? currentRetryCount : 8))) * config.errorRetryInterval;
  if (!isUndefined(maxRetryCount) && currentRetryCount > maxRetryCount) {
    return;
  }
  setTimeout(revalidate, timeout, opts);
};
var compare = dequal;
var [cache, mutate, , , unload] = initCache(/* @__PURE__ */ new Map());
var defaultConfig = mergeObjects(
  {
    // events
    onLoadingSlow: noop,
    onSuccess: noop,
    onError: noop,
    onErrorRetry,
    onDiscarded: noop,
    // switches
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    revalidateIfStale: true,
    shouldRetryOnError: true,
    // timeouts
    errorRetryInterval: slowConnection ? 1e4 : 5e3,
    focusThrottleInterval: 5 * 1e3,
    dedupingInterval: 2 * 1e3,
    loadingTimeout: slowConnection ? 5e3 : 3e3,
    // providers
    compare,
    isPaused: () => false,
    cache,
    mutate,
    unload,
    fallback: {}
  },
  // use web preset by default
  preset
);
var mergeConfigs = (a, b) => {
  const v = mergeObjects(a, b);
  if (b) {
    const { use: u1, fallback: f1, cacheData: c1 } = a;
    const { use: u2, fallback: f2, cacheData: c2 } = b;
    if (u1 && u2) {
      v.use = u1.concat(u2);
    }
    if (f1 && f2) {
      v.fallback = mergeObjects(f1, f2);
    }
    if (c1 && c2) {
      v.cacheData = mergeObjects(c1, c2);
    }
  }
  return v;
};
var SWRConfigContext = (0, import_react.createContext)({});
var SWRConfig = (props) => {
  const { value } = props;
  const parentConfig = (0, import_react.useContext)(SWRConfigContext);
  const isFunctionalConfig = isFunction(value);
  const config = (0, import_react.useMemo)(() => isFunctionalConfig ? value(parentConfig) : value, [
    isFunctionalConfig,
    parentConfig,
    value
  ]);
  const extendedConfig = (0, import_react.useMemo)(() => isFunctionalConfig ? config : mergeConfigs(parentConfig, config), [
    isFunctionalConfig,
    parentConfig,
    config
  ]);
  const provider = config && config.provider;
  const cacheContextRef = (0, import_react.useRef)(UNDEFINED);
  if (provider && !cacheContextRef.current) {
    cacheContextRef.current = initCache(provider(extendedConfig.cache || cache), config);
  }
  const cacheContext = cacheContextRef.current;
  if (cacheContext) {
    extendedConfig.cache = cacheContext[0];
    extendedConfig.mutate = cacheContext[1];
    extendedConfig.unload = cacheContext[4];
  }
  useIsomorphicLayoutEffect(() => {
    if (cacheContext) {
      cacheContext[2] && cacheContext[2]();
      return cacheContext[3];
    }
  }, []);
  return (0, import_react.createElement)(SWRConfigContext.Provider, mergeObjects(props, {
    value: extendedConfig
  }));
};

// node_modules/swr/dist/_internal/constants.mjs
var INFINITE_PREFIX = "$inf$";

// node_modules/swr/dist/_internal/index.mjs
var import_react2 = __toESM(require_react(), 1);
var enableDevtools = isWindowDefined && window.__SWR_DEVTOOLS_USE__;
var use = enableDevtools ? window.__SWR_DEVTOOLS_USE__ : [];
var setupDevTools = () => {
  if (enableDevtools) {
    window.__SWR_DEVTOOLS_REACT__ = import_react2.default;
  }
};
var normalize = (args) => {
  return isFunction(args[1]) ? [
    args[0],
    args[1],
    args[2] || {}
  ] : [
    args[0],
    null,
    (args[1] === null ? args[2] : args[1]) || {}
  ];
};
var useSWRConfig = () => {
  const parentConfig = (0, import_react2.useContext)(SWRConfigContext);
  const mergedConfig = (0, import_react2.useMemo)(() => mergeObjects(defaultConfig, parentConfig), [
    parentConfig
  ]);
  return mergedConfig;
};
var middleware = (useSWRNext) => (key_, fetcher_, config) => {
  const fetcher = fetcher_ && ((...args) => {
    const [key] = serialize(key_);
    const [, , , PRELOAD] = SWRGlobalState.get(cache);
    if (key.startsWith(INFINITE_PREFIX)) {
      return fetcher_(...args);
    }
    const req = PRELOAD[key];
    if (isUndefined(req)) return fetcher_(...args);
    delete PRELOAD[key];
    return req;
  });
  return useSWRNext(key_, fetcher, config);
};
var BUILT_IN_MIDDLEWARE = use.concat(middleware);
var withArgs = (hook) => {
  return function useSWRArgs(...args) {
    const fallbackConfig = useSWRConfig();
    const [key, fn, _config] = normalize(args);
    const config = mergeConfigs(fallbackConfig, _config);
    let next = hook;
    const { use: use3 } = config;
    const middleware2 = (use3 || []).concat(BUILT_IN_MIDDLEWARE);
    for (let i = middleware2.length; i--; ) {
      next = middleware2[i](next);
    }
    return next(key, fn || config.fetcher || null, config);
  };
};
var subscribeCallback = (key, callbacks, callback) => {
  const keyedRevalidators = callbacks[key] || (callbacks[key] = []);
  keyedRevalidators.push(callback);
  return () => {
    const index = keyedRevalidators.indexOf(callback);
    if (index >= 0) {
      keyedRevalidators[index] = keyedRevalidators[keyedRevalidators.length - 1];
      keyedRevalidators.pop();
    }
  };
};
setupDevTools();

// node_modules/swr/dist/use-swr-emll9s78.mjs
var use2 = import_react3.default.use || // This extra generic is to avoid TypeScript mixing up the generic and JSX sytax
// and emitting an error.
// We assume that this is only for the `use(thenable)` case, not `use(context)`.
// https://github.com/facebook/react/blob/aed00dacfb79d17c53218404c52b1c7aa59c4a89/packages/react-server/src/ReactFizzThenable.js#L45
((thenable) => {
  switch (thenable.status) {
    case "pending":
      throw thenable;
    case "fulfilled":
      return thenable.value;
    case "rejected":
      throw thenable.reason;
    default:
      thenable.status = "pending";
      thenable.then((v) => {
        thenable.status = "fulfilled";
        thenable.value = v;
      }, (e) => {
        thenable.status = "rejected";
        thenable.reason = e;
      });
      throw thenable;
  }
});
var WITH_DEDUPE = {
  dedupe: true
};
var isCacheDataConsumed = (consumedCacheData, cacheData, key) => {
  var _consumedCacheData_get;
  return cacheData ? ((_consumedCacheData_get = consumedCacheData.get(cacheData)) == null ? void 0 : _consumedCacheData_get.has(key)) === true : false;
};
var markCacheDataConsumed = (consumedCacheData, cacheData, key) => {
  if (!cacheData) return;
  let consumedKeys = consumedCacheData.get(cacheData);
  if (!consumedKeys) {
    consumedKeys = /* @__PURE__ */ new Set();
    consumedCacheData.set(cacheData, consumedKeys);
  }
  consumedKeys.add(key);
};
var commitCacheData = ({ value, getCacheData, canCommit, setCache }) => {
  const commit = (state) => {
    if (canCommit() && isUndefined(getCacheData())) {
      setCache(state);
    }
  };
  Promise.resolve(value).then((data) => {
    commit({
      data,
      error: UNDEFINED
    });
  }, (error) => {
    commit({
      error
    });
  });
};
var resolvedUndef = Promise.resolve(UNDEFINED);
resolvedUndef.status = "fulfilled";
resolvedUndef.value = UNDEFINED;
var sub = () => noop;
var useSWRHandler = (_key, fetcher, config) => {
  const { cache: cache2, compare: compare2, suspense, fallbackData, revalidateOnMount, revalidateIfStale, refreshInterval, refreshWhenHidden, refreshWhenOffline, keepPreviousData, strictServerPrefetchWarning } = config;
  const [EVENT_REVALIDATORS, MUTATION, FETCH, PRELOAD] = SWRGlobalState.get(cache2);
  const [key, fnArg] = serialize(_key);
  const initialMountedRef = (0, import_react3.useRef)(false);
  const unmountedRef = (0, import_react3.useRef)(false);
  const keyRef = (0, import_react3.useRef)(key);
  const fetcherRef = (0, import_react3.useRef)(fetcher);
  const configRef = (0, import_react3.useRef)(config);
  const getConfig = () => configRef.current;
  const isActive = () => getConfig().isVisible() && getConfig().isOnline();
  const [getCache, setCache, subscribeCache, getInitialCache] = createCacheHelper(cache2, key);
  const stateDependencies = (0, import_react3.useRef)({}).current;
  const fallback = isUndefined(fallbackData) ? isUndefined(config.fallback) ? UNDEFINED : config.fallback[key] : fallbackData;
  const serverCacheData = config.cacheData;
  const configCacheData = !key ? UNDEFINED : serverCacheData == null ? void 0 : serverCacheData[key];
  const req = key ? PRELOAD[key] : UNDEFINED;
  const hasCacheData = isUndefined(req) && !isUndefined(configCacheData);
  const preloadedData = hasCacheData ? configCacheData : req;
  const isEqual = (prev, current) => {
    for (const _ in stateDependencies) {
      const t = _;
      if (t === "data") {
        if (!compare2(prev[t], current[t])) {
          if (!isUndefined(prev[t])) {
            return false;
          }
          if (!compare2(returnedData, current[t])) {
            return false;
          }
        }
      } else {
        if (current[t] !== prev[t]) {
          return false;
        }
      }
    }
    return true;
  };
  const isInitialMount = !initialMountedRef.current;
  const getSnapshot = (0, import_react3.useMemo)(() => {
    const cachedData2 = getCache();
    const initialData = getInitialCache();
    const getSelectedCache = (state) => {
      const snapshot = mergeObjects(state);
      delete snapshot._k;
      const shouldStartRequest = (() => {
        if (!key) return false;
        if (!fetcher) return false;
        if (getConfig().isPaused()) return false;
        if (isInitialMount && !isUndefined(revalidateOnMount)) return revalidateOnMount;
        const data2 = !isUndefined(fallback) ? fallback : snapshot.data;
        if (suspense && hasCacheData && isUndefined(data2)) return false;
        if (suspense) return isUndefined(data2) || revalidateIfStale;
        return isUndefined(data2) || revalidateIfStale;
      })();
      if (!shouldStartRequest) {
        return snapshot;
      }
      return {
        isValidating: true,
        isLoading: true,
        ...snapshot
      };
    };
    const clientSnapshot = getSelectedCache(cachedData2);
    const serverSnapshot = cachedData2 === initialData ? clientSnapshot : getSelectedCache(initialData);
    let memorizedSnapshot = clientSnapshot;
    return [
      () => {
        const newSnapshot = getSelectedCache(getCache());
        const compareResult = isEqual(newSnapshot, memorizedSnapshot);
        if (compareResult) {
          memorizedSnapshot.data = newSnapshot.data;
          memorizedSnapshot.isLoading = newSnapshot.isLoading;
          memorizedSnapshot.isValidating = newSnapshot.isValidating;
          memorizedSnapshot.error = newSnapshot.error;
          return memorizedSnapshot;
        } else {
          memorizedSnapshot = newSnapshot;
          return newSnapshot;
        }
      },
      () => serverSnapshot
    ];
  }, [
    cache2,
    key
  ]);
  const cached = (0, import_shim.useSyncExternalStore)((0, import_react3.useCallback)(
    (callback) => subscribeCache(key, (current, prev) => {
      if (!isEqual(prev, current)) callback();
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      cache2,
      key
    ]
  ), getSnapshot[0], getSnapshot[1]);
  const hasRevalidator = EVENT_REVALIDATORS[key] && EVENT_REVALIDATORS[key].length > 0;
  const cachedData = cached.data;
  let data = isUndefined(cachedData) ? fallback && isPromiseLike(fallback) ? use2(fallback) : fallback : cachedData;
  const error = cached.error;
  const laggyDataRef = (0, import_react3.useRef)(data);
  const consumedCacheDataRef = (0, import_react3.useRef)(UNDEFINED);
  let consumedCacheData = consumedCacheDataRef.current;
  if (!consumedCacheData) {
    consumedCacheData = /* @__PURE__ */ new WeakMap();
    consumedCacheDataRef.current = consumedCacheData;
  }
  const preloadCacheRef = (0, import_react3.useRef)(null);
  let returnedData = keepPreviousData ? isUndefined(cachedData) ? isUndefined(laggyDataRef.current) ? data : laggyDataRef.current : cachedData : data;
  const hasKeyButNoData = key && isUndefined(data);
  const hydrationRef = (0, import_react3.useRef)(null);
  !IS_SERVER && // getServerSnapshot is only called during hydration
  // eslint-disable-next-line react-hooks/rules-of-hooks
  (0, import_shim.useSyncExternalStore)(sub, () => {
    hydrationRef.current = false;
    return hydrationRef;
  }, () => {
    hydrationRef.current = true;
    return hydrationRef;
  });
  const isHydration = hydrationRef.current;
  if (strictServerPrefetchWarning && isHydration && !suspense && hasKeyButNoData) {
    console.warn(`Missing pre-initiated data for serialized key "${key}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
  }
  const shouldDoInitialRevalidation = (() => {
    if (!key || !fetcher) return false;
    if (getConfig().isPaused()) return false;
    if (hasRevalidator && !isUndefined(error)) return false;
    if (isInitialMount && !isUndefined(revalidateOnMount)) return revalidateOnMount;
    if (suspense && hasCacheData && hasKeyButNoData) return false;
    if (suspense) return isUndefined(data) ? false : revalidateIfStale;
    return isUndefined(data) || revalidateIfStale;
  })();
  const defaultValidatingState = isInitialMount && shouldDoInitialRevalidation;
  const isValidating = isUndefined(cached.isValidating) ? defaultValidatingState : cached.isValidating;
  const isLoading = isUndefined(cached.isLoading) ? defaultValidatingState : cached.isLoading;
  const revalidate = (0, import_react3.useCallback)(
    async (revalidateOpts) => {
      const currentFetcher = fetcherRef.current;
      if (!key || !currentFetcher || unmountedRef.current || getConfig().isPaused()) {
        return false;
      }
      let newData;
      let startAt;
      let loading = true;
      const opts = revalidateOpts || {};
      const shouldStartNewRequest = !FETCH[key] || !opts.dedupe;
      const shouldUseRSCPreload = hasCacheData && !isCacheDataConsumed(consumedCacheData, serverCacheData, key) && !isUndefined(preloadedData) && isUndefined(getCache().data);
      const callbackSafeguard = () => {
        if (IS_REACT_LEGACY) {
          return !unmountedRef.current && key === keyRef.current && initialMountedRef.current;
        }
        return key === keyRef.current;
      };
      const finalState = {
        isValidating: false,
        isLoading: false
      };
      const finishRequestAndUpdateState = () => {
        setCache(finalState);
      };
      const cleanupState = () => {
        const requestInfo = FETCH[key];
        if (requestInfo && requestInfo[1] === startAt) {
          delete FETCH[key];
        }
      };
      const initialState = {
        isValidating: true
      };
      if (isUndefined(getCache().data)) {
        initialState.isLoading = true;
      }
      try {
        if (shouldStartNewRequest) {
          setCache(initialState);
          if (config.loadingTimeout && isUndefined(getCache().data)) {
            setTimeout(() => {
              if (loading && callbackSafeguard()) {
                getConfig().onLoadingSlow(key, config);
              }
            }, config.loadingTimeout);
          }
          if (shouldUseRSCPreload) {
            markCacheDataConsumed(consumedCacheData, serverCacheData, key);
          }
          FETCH[key] = [
            shouldUseRSCPreload ? preloadedData : currentFetcher(fnArg),
            getTimestamp()
          ];
          if (shouldUseRSCPreload && PRELOAD[key]) {
            delete PRELOAD[key];
          }
        }
        ;
        [newData, startAt] = FETCH[key];
        newData = await newData;
        if (shouldStartNewRequest) {
          setTimeout(cleanupState, config.dedupingInterval);
        }
        if (!FETCH[key] || FETCH[key][1] !== startAt) {
          if (shouldStartNewRequest) {
            if (callbackSafeguard()) {
              getConfig().onDiscarded(key);
            }
          }
          return false;
        }
        finalState.error = UNDEFINED;
        const mutationInfo = MUTATION[key];
        if (!isUndefined(mutationInfo) && // case 1
        (startAt <= mutationInfo[0] || // case 2
        startAt <= mutationInfo[1] || // case 3
        mutationInfo[1] === 0)) {
          finishRequestAndUpdateState();
          if (shouldStartNewRequest) {
            if (callbackSafeguard()) {
              getConfig().onDiscarded(key);
            }
          }
          return false;
        }
        const cacheData = getCache().data;
        finalState.data = compare2(cacheData, newData) ? cacheData : newData;
        if (shouldStartNewRequest) {
          if (callbackSafeguard()) {
            getConfig().onSuccess(newData, key, config);
          }
        }
      } catch (err) {
        cleanupState();
        const currentConfig = getConfig();
        const { shouldRetryOnError } = currentConfig;
        if (!currentConfig.isPaused()) {
          finalState.error = err;
          if (shouldStartNewRequest && callbackSafeguard()) {
            currentConfig.onError(err, key, currentConfig);
            if (shouldRetryOnError === true || isFunction(shouldRetryOnError) && shouldRetryOnError(err)) {
              if (!getConfig().revalidateOnFocus || !getConfig().revalidateOnReconnect || isActive()) {
                currentConfig.onErrorRetry(err, key, currentConfig, (_opts) => {
                  const revalidators = EVENT_REVALIDATORS[key];
                  if (revalidators && revalidators[0]) {
                    revalidators[0](ERROR_REVALIDATE_EVENT, _opts);
                  }
                }, {
                  retryCount: (opts.retryCount || 0) + 1,
                  dedupe: true
                });
              }
            }
          }
        }
      }
      loading = false;
      finishRequestAndUpdateState();
      return true;
    },
    // `setState` is immutable, and `eventsCallback`, `fnArg`, and
    // `keyValidating` are depending on `key`, so we can exclude them from
    // the deps array.
    //
    // FIXME:
    // `fn` and `config` might be changed during the lifecycle,
    // but they might be changed every render like this.
    // `useSWR('key', () => fetch('/api/'), { suspense: true })`
    // So we omit the values from the deps array
    // even though it might cause unexpected behaviors.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      key,
      cache2
    ]
  );
  const boundMutate = (0, import_react3.useCallback)(
    // Use callback to make sure `keyRef.current` returns latest result every time
    (...args) => {
      return internalMutate(cache2, keyRef.current, ...args);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  useIsomorphicLayoutEffect(() => {
    const preloaded = preloadCacheRef.current;
    if (!preloaded) return;
    preloadCacheRef.current = null;
    markCacheDataConsumed(consumedCacheData, preloaded.cacheData, preloaded.key);
    if (isUndefined(getCache().data)) {
      setCache({
        data: preloaded.data,
        error: UNDEFINED,
        _k: preloaded._k
      });
    }
    if (PRELOAD[preloaded.key]) {
      delete PRELOAD[preloaded.key];
    }
  });
  useIsomorphicLayoutEffect(() => {
    fetcherRef.current = fetcher;
    configRef.current = config;
    if (!isUndefined(cachedData)) {
      laggyDataRef.current = cachedData;
    }
  });
  useIsomorphicLayoutEffect(() => {
    if (fetcher || !hasCacheData || isUndefined(preloadedData) || isCacheDataConsumed(consumedCacheData, serverCacheData, key) || !isUndefined(getCache().data)) {
      return;
    }
    markCacheDataConsumed(consumedCacheData, serverCacheData, key);
    const mutation = MUTATION[key];
    commitCacheData({
      value: preloadedData,
      getCacheData: () => getCache().data,
      canCommit: () => !unmountedRef.current && key === keyRef.current && MUTATION[key] === mutation,
      setCache: (state) => setCache({
        ...state,
        _k: fnArg
      })
    });
  });
  useIsomorphicLayoutEffect(() => {
    if (!key) return;
    const softRevalidate = revalidate.bind(UNDEFINED, WITH_DEDUPE);
    let nextFocusRevalidatedAt = 0;
    if (getConfig().revalidateOnFocus) {
      const initNow = Date.now();
      nextFocusRevalidatedAt = initNow + getConfig().focusThrottleInterval;
    }
    const onRevalidate = (type, opts = {}) => {
      if (type == FOCUS_EVENT) {
        const now = Date.now();
        if (getConfig().revalidateOnFocus && now > nextFocusRevalidatedAt && isActive()) {
          nextFocusRevalidatedAt = now + getConfig().focusThrottleInterval;
          softRevalidate();
        }
      } else if (type == RECONNECT_EVENT) {
        if (getConfig().revalidateOnReconnect && isActive()) {
          softRevalidate();
        }
      } else if (type == MUTATE_EVENT) {
        return revalidate();
      } else if (type == ERROR_REVALIDATE_EVENT) {
        return revalidate(opts);
      } else if (type == UNLOAD_EVENT) {
        laggyDataRef.current = UNDEFINED;
        if (opts.revalidate) {
          return revalidate();
        }
      }
      return;
    };
    const unsubEvents = subscribeCallback(key, EVENT_REVALIDATORS, onRevalidate);
    unmountedRef.current = false;
    keyRef.current = key;
    initialMountedRef.current = true;
    setCache({
      _k: fnArg
    });
    if (shouldDoInitialRevalidation) {
      if (!FETCH[key]) {
        if (isUndefined(data) || IS_SERVER) {
          softRevalidate();
        } else {
          rAF(softRevalidate);
        }
      }
    }
    return () => {
      unmountedRef.current = true;
      unsubEvents();
    };
  }, [
    key
  ]);
  useIsomorphicLayoutEffect(() => {
    let timer;
    function next() {
      const interval = isFunction(refreshInterval) ? refreshInterval(getCache().data) : refreshInterval;
      if (interval && timer !== -1) {
        timer = setTimeout(execute, interval);
      }
    }
    function execute() {
      if (!getCache().error && (refreshWhenHidden || getConfig().isVisible()) && (refreshWhenOffline || getConfig().isOnline())) {
        revalidate(WITH_DEDUPE).then(next);
      } else {
        next();
      }
    }
    next();
    return () => {
      if (timer) {
        clearTimeout(timer);
        timer = -1;
      }
    };
  }, [
    refreshInterval,
    refreshWhenHidden,
    refreshWhenOffline,
    key
  ]);
  (0, import_react3.useDebugValue)(returnedData);
  if (suspense) {
    if (!IS_REACT_LEGACY && IS_SERVER && hasKeyButNoData && isUndefined(preloadedData)) {
      throw new Error("Fallback data is required when using Suspense in SSR.");
    }
    if (hasKeyButNoData) {
      fetcherRef.current = fetcher;
      configRef.current = config;
      unmountedRef.current = false;
    }
    const shouldConsumePreload = !isUndefined(preloadedData) && hasKeyButNoData;
    let preloadData = UNDEFINED;
    if (shouldConsumePreload && hasCacheData) {
      preloadData = preloadedData && isPromiseLike(preloadedData) ? use2(preloadedData) : preloadedData;
      data = preloadData;
      returnedData = preloadData;
      if (!IS_SERVER) {
        preloadCacheRef.current = {
          data: preloadData,
          _k: fnArg,
          key,
          cacheData: serverCacheData
        };
      }
    } else {
      const mutateReq = shouldConsumePreload ? boundMutate(preloadedData) : resolvedUndef;
      use2(mutateReq);
    }
    if (!isUndefined(error) && hasKeyButNoData) {
      throw error;
    }
    const revalidation = hasKeyButNoData && isUndefined(preloadData) ? revalidate(WITH_DEDUPE) : resolvedUndef;
    if (!isUndefined(returnedData) && hasKeyButNoData) {
      revalidation.status = "fulfilled";
      revalidation.value = true;
    }
    use2(revalidation);
  }
  const swrResponse = {
    mutate: boundMutate,
    get data() {
      stateDependencies.data = true;
      return returnedData;
    },
    get error() {
      stateDependencies.error = true;
      return error;
    },
    get isValidating() {
      stateDependencies.isValidating = true;
      return isValidating;
    },
    get isLoading() {
      stateDependencies.isLoading = true;
      return isLoading;
    }
  };
  return swrResponse;
};
var SWRConfig2 = OBJECT.defineProperty(SWRConfig, "defaultValue", {
  value: defaultConfig
});
var useSWR = withArgs(useSWRHandler);

// node_modules/@ai-sdk/react/dist/index.js
var import_throttleit = __toESM(require_throttleit());
var import_jsx_runtime = __toESM(require_jsx_runtime());
var getOriginalFetch = () => fetch;
function useObject({ api, id, schema, initialValue, fetch: fetch2, onError, onFinish, headers, credentials }) {
  const hookId = (0, import_react4.useId)();
  const { data, mutate: mutate2 } = useSWR([id ?? hookId, "object"], null, { fallbackData: { object: initialValue } });
  const [error, setError] = (0, import_react4.useState)(void 0);
  const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
  const abortControllerRef = (0, import_react4.useRef)(null);
  const stop = (0, import_react4.useCallback)(() => {
    var _a3;
    try {
      (_a3 = abortControllerRef.current) == null ? void 0 : _a3.abort();
    } catch {
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, []);
  const submit = async (input) => {
    const abortController = new AbortController();
    try {
      clearObject();
      setIsLoading(true);
      abortControllerRef.current = abortController;
      const resolvedHeaders = await resolve(headers);
      const response = await (fetch2 ?? getOriginalFetch())(api, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...normalizeHeaders(resolvedHeaders)
        },
        credentials,
        signal: abortController.signal,
        body: JSON.stringify(input)
      });
      if (!response.ok) throw new Error(await response.text() || "Failed to fetch the response.");
      if (response.body == null) throw new Error("The response body is empty.");
      let accumulatedText = "";
      let latestObject = void 0;
      await response.body.pipeThrough(new TextDecoderStream()).pipeTo(new WritableStream({
        async write(chunk) {
          accumulatedText += chunk;
          const { value } = await parsePartialJson(accumulatedText);
          const currentObject = value;
          if (!isDeepEqualData(latestObject, currentObject)) {
            latestObject = currentObject;
            if (abortControllerRef.current === abortController) mutate2({ object: currentObject });
          }
        },
        async close() {
          if (abortControllerRef.current === abortController) setIsLoading(false);
          if (onFinish != null) {
            const validationResult = await safeValidateTypes({
              value: latestObject,
              schema: asSchema(schema)
            });
            await onFinish(validationResult.success ? {
              object: validationResult.value,
              error: void 0
            } : {
              object: void 0,
              error: validationResult.error
            });
          }
          if (abortControllerRef.current === abortController) abortControllerRef.current = null;
        }
      }));
    } catch (error2) {
      if (isAbortError(error2)) return;
      if (onError && error2 instanceof Error) onError(error2);
      if (abortControllerRef.current === abortController) {
        setIsLoading(false);
        abortControllerRef.current = null;
        setError(error2 instanceof Error ? error2 : new Error(String(error2)));
      }
    }
  };
  const clear = () => {
    stop();
    clearObject();
  };
  const clearObject = () => {
    setError(void 0);
    setIsLoading(false);
    mutate2({ object: void 0 });
  };
  return {
    submit,
    object: data == null ? void 0 : data.object,
    error,
    isLoading,
    stop,
    clear
  };
}
function throttle(fn, waitMs) {
  return waitMs != null ? (0, import_throttleit.default)(fn, waitMs) : fn;
}
function cloneMetadata(metadata) {
  if (Array.isArray(metadata)) return [...metadata];
  if (metadata != null && typeof metadata === "object" && (Object.getPrototypeOf(metadata) === Object.prototype || Object.getPrototypeOf(metadata) === null)) return { ...metadata };
  return metadata;
}
var _messages, _status, _error, _queuedMessages, _messagesCallbacks, _queuedMessagesCallbacks, _statusCallbacks, _errorCallbacks, _callMessagesCallbacks, _callStatusCallbacks, _callErrorCallbacks, _a;
var ReactChatState = (_a = class {
  constructor(initialMessages = []) {
    __privateAdd(this, _messages);
    __privateAdd(this, _status);
    __privateAdd(this, _error);
    __privateAdd(this, _queuedMessages);
    __privateAdd(this, _messagesCallbacks);
    __privateAdd(this, _queuedMessagesCallbacks);
    __privateAdd(this, _statusCallbacks);
    __privateAdd(this, _errorCallbacks);
    __privateAdd(this, _callMessagesCallbacks);
    __privateAdd(this, _callStatusCallbacks);
    __privateAdd(this, _callErrorCallbacks);
    __privateSet(this, _status, "ready");
    __privateSet(this, _error, void 0);
    __privateSet(this, _queuedMessages, []);
    __privateSet(this, _messagesCallbacks, /* @__PURE__ */ new Set());
    __privateSet(this, _queuedMessagesCallbacks, /* @__PURE__ */ new Set());
    __privateSet(this, _statusCallbacks, /* @__PURE__ */ new Set());
    __privateSet(this, _errorCallbacks, /* @__PURE__ */ new Set());
    this.pushMessage = (message) => {
      __privateSet(this, _messages, __privateGet(this, _messages).concat(message));
      __privateGet(this, _callMessagesCallbacks).call(this);
    };
    this.popMessage = () => {
      __privateSet(this, _messages, __privateGet(this, _messages).slice(0, -1));
      __privateGet(this, _callMessagesCallbacks).call(this);
    };
    this.replaceMessage = (index, message) => {
      __privateSet(this, _messages, [
        ...__privateGet(this, _messages).slice(0, index),
        this.snapshot(message),
        ...__privateGet(this, _messages).slice(index + 1)
      ]);
      __privateGet(this, _callMessagesCallbacks).call(this);
    };
    this.snapshot = (value) => {
      if (value == null || typeof value !== "object" || !("parts" in value) || !Array.isArray(value.parts)) return value;
      const message = value;
      const snapshot = {
        ...message,
        parts: message.parts.map((part) => ({ ...part }))
      };
      if ("metadata" in message) snapshot.metadata = cloneMetadata(message.metadata);
      return snapshot;
    };
    this["~registerMessagesCallback"] = (onChange, throttleWaitMs) => {
      const callback = throttleWaitMs ? throttle(onChange, throttleWaitMs) : onChange;
      __privateGet(this, _messagesCallbacks).add(callback);
      return () => {
        __privateGet(this, _messagesCallbacks).delete(callback);
      };
    };
    this["~registerStatusCallback"] = (onChange) => {
      __privateGet(this, _statusCallbacks).add(onChange);
      return () => {
        __privateGet(this, _statusCallbacks).delete(onChange);
      };
    };
    this["~registerErrorCallback"] = (onChange) => {
      __privateGet(this, _errorCallbacks).add(onChange);
      return () => {
        __privateGet(this, _errorCallbacks).delete(onChange);
      };
    };
    this["~registerQueuedMessagesCallback"] = (onChange) => {
      __privateGet(this, _queuedMessagesCallbacks).add(onChange);
      return () => {
        __privateGet(this, _queuedMessagesCallbacks).delete(onChange);
      };
    };
    __privateSet(this, _callMessagesCallbacks, () => {
      __privateGet(this, _messagesCallbacks).forEach((callback) => callback());
    });
    __privateSet(this, _callStatusCallbacks, () => {
      __privateGet(this, _statusCallbacks).forEach((callback) => callback());
    });
    __privateSet(this, _callErrorCallbacks, () => {
      __privateGet(this, _errorCallbacks).forEach((callback) => callback());
    });
    __privateSet(this, _messages, initialMessages);
  }
  get status() {
    return __privateGet(this, _status);
  }
  set status(newStatus) {
    __privateSet(this, _status, newStatus);
    __privateGet(this, _callStatusCallbacks).call(this);
  }
  get error() {
    return __privateGet(this, _error);
  }
  set error(newError) {
    __privateSet(this, _error, newError);
    __privateGet(this, _callErrorCallbacks).call(this);
  }
  get experimental_queuedMessages() {
    return __privateGet(this, _queuedMessages);
  }
  set experimental_queuedMessages(newQueuedMessages) {
    __privateSet(this, _queuedMessages, newQueuedMessages);
    __privateGet(this, _queuedMessagesCallbacks).forEach((callback) => callback());
  }
  get messages() {
    return __privateGet(this, _messages);
  }
  set messages(newMessages) {
    __privateSet(this, _messages, [...newMessages]);
    __privateGet(this, _callMessagesCallbacks).call(this);
  }
}, _messages = new WeakMap(), _status = new WeakMap(), _error = new WeakMap(), _queuedMessages = new WeakMap(), _messagesCallbacks = new WeakMap(), _queuedMessagesCallbacks = new WeakMap(), _statusCallbacks = new WeakMap(), _errorCallbacks = new WeakMap(), _callMessagesCallbacks = new WeakMap(), _callStatusCallbacks = new WeakMap(), _callErrorCallbacks = new WeakMap(), _a);
var _state, _a2;
var Chat = (_a2 = class extends AbstractChat {
  constructor({ messages, ...init }) {
    const state = new ReactChatState(messages);
    super({
      ...init,
      state
    });
    __privateAdd(this, _state);
    this["~registerMessagesCallback"] = (onChange, throttleWaitMs) => __privateGet(this, _state)["~registerMessagesCallback"](onChange, throttleWaitMs);
    this["~registerStatusCallback"] = (onChange) => __privateGet(this, _state)["~registerStatusCallback"](onChange);
    this["~registerErrorCallback"] = (onChange) => __privateGet(this, _state)["~registerErrorCallback"](onChange);
    this["~registerQueuedMessagesCallback"] = (onChange) => __privateGet(this, _state)["~registerQueuedMessagesCallback"](onChange);
    __privateSet(this, _state, state);
  }
}, _state = new WeakMap(), _a2);
var automaticResumeStates = /* @__PURE__ */ new WeakMap();
function resumeOnVisible({ chat, state }) {
  if (document.visibilityState !== "visible" || state.pendingVisibilityResume != null) return;
  const isRegistered = () => automaticResumeStates.get(chat) === state && state.registrations.size > 0;
  const clearPendingResume = () => {
    state.pendingVisibilityResume = void 0;
  };
  state.pendingVisibilityResume = chat["~resumeStreamIfDisconnected"]({ shouldResume: () => isRegistered() && document.visibilityState === "visible" }).then(clearPendingResume, clearPendingResume);
}
function registerAutomaticResume({ chat, registration }) {
  let state = automaticResumeStates.get(chat);
  if (state == null) {
    const newState = { registrations: /* @__PURE__ */ new Set() };
    automaticResumeStates.set(chat, newState);
    state = newState;
    if (typeof document !== "undefined") {
      const onVisibilityChange = () => resumeOnVisible({
        chat,
        state: newState
      });
      document.addEventListener("visibilitychange", onVisibilityChange);
      newState.cleanupVisibilityListener = () => {
        document.removeEventListener("visibilitychange", onVisibilityChange);
      };
    }
  }
  const { registrations } = state;
  const shouldResume = registrations.size === 0;
  registrations.add(registration);
  if (shouldResume && chat.status !== "submitted" && chat.status !== "streaming") chat.resumeStream();
  return () => {
    var _a3;
    registrations.delete(registration);
    if (registrations.size === 0) {
      (_a3 = state.cleanupVisibilityListener) == null ? void 0 : _a3.call(state);
      automaticResumeStates.delete(chat);
    }
  };
}
function readChatSnapshot(chat) {
  return {
    chat,
    messages: chat.messages,
    status: chat.status,
    error: chat.error,
    experimental_queuedMessages: chat.experimental_queuedMessages
  };
}
function equalChatSnapshots(current, next) {
  return current.chat === next.chat && current.messages === next.messages && current.status === next.status && current.error === next.error && current.experimental_queuedMessages === next.experimental_queuedMessages;
}
function useChat({ throttle: throttle2, experimental_throttle, resume = false, ...options } = {}) {
  const throttleWaitMs = throttle2 ?? experimental_throttle;
  const automaticResumeRegistration = (0, import_react4.useRef)({});
  const latestRef = (0, import_react4.useRef)({});
  if (!("chat" in options)) latestRef.current = {
    onToolCall: options.onToolCall,
    onData: options.onData,
    onFinish: options.onFinish,
    onError: options.onError,
    sendAutomaticallyWhen: options.sendAutomaticallyWhen,
    transport: options.transport
  };
  let defaultTransport;
  const getTransport = () => latestRef.current.transport ?? (defaultTransport ?? (defaultTransport = new DefaultChatTransport()));
  const chatOptions = {
    ...options,
    transport: {
      get resumeStreamIsReplay() {
        return getTransport().resumeStreamIsReplay;
      },
      sendMessages: (sendOptions) => getTransport().sendMessages(sendOptions),
      reconnectToStream: (reconnectOptions) => getTransport().reconnectToStream(reconnectOptions)
    },
    onToolCall: (arg) => {
      var _a3, _b;
      return (_b = (_a3 = latestRef.current).onToolCall) == null ? void 0 : _b.call(_a3, arg);
    },
    onData: (arg) => {
      var _a3, _b;
      return (_b = (_a3 = latestRef.current).onData) == null ? void 0 : _b.call(_a3, arg);
    },
    onFinish: (arg) => {
      var _a3, _b;
      return (_b = (_a3 = latestRef.current).onFinish) == null ? void 0 : _b.call(_a3, arg);
    },
    onError: (arg) => {
      var _a3, _b;
      return (_b = (_a3 = latestRef.current).onError) == null ? void 0 : _b.call(_a3, arg);
    },
    sendAutomaticallyWhen: (arg) => {
      var _a3, _b;
      return ((_b = (_a3 = latestRef.current).sendAutomaticallyWhen) == null ? void 0 : _b.call(_a3, arg)) ?? false;
    }
  };
  const chatKey = "chat" in options ? options.chat : options.id;
  const { chat, isExternallyManaged } = (0, import_react4.useMemo)(() => ({
    chat: "chat" in options ? options.chat : new Chat(chatOptions),
    isExternallyManaged: "chat" in options
  }), [chatKey]);
  (0, import_react4.useEffect)(() => {
    if (isExternallyManaged) return;
    return () => {
      chat.stop();
    };
  }, [chat, isExternallyManaged]);
  const [snapshot, setSnapshot] = (0, import_react4.useState)(() => readChatSnapshot(chat));
  if (snapshot.chat !== chat) setSnapshot(readChatSnapshot(chat));
  (0, import_react4.useEffect)(() => {
    let isSubscribed = true;
    const publishSnapshot = () => {
      if (!isSubscribed) return;
      const nextSnapshot2 = readChatSnapshot(chat);
      setSnapshot((current) => current.chat !== chat || equalChatSnapshots(current, nextSnapshot2) ? current : nextSnapshot2);
    };
    const unsubscribes = [
      chat["~registerMessagesCallback"](publishSnapshot, throttleWaitMs),
      chat["~registerStatusCallback"](publishSnapshot),
      chat["~registerErrorCallback"](publishSnapshot),
      chat["~registerQueuedMessagesCallback"](publishSnapshot)
    ];
    const nextSnapshot = readChatSnapshot(chat);
    setSnapshot((current) => equalChatSnapshots(current, nextSnapshot) ? current : nextSnapshot);
    return () => {
      isSubscribed = false;
      unsubscribes.forEach((unsubscribe) => unsubscribe());
    };
  }, [chat, throttleWaitMs]);
  const { messages, status, error, experimental_queuedMessages } = snapshot;
  const setMessages = (0, import_react4.useCallback)((messagesParam) => {
    if (typeof messagesParam === "function") messagesParam = messagesParam(chat.messages);
    chat.messages = messagesParam;
  }, [chat]);
  (0, import_react4.useEffect)(() => {
    if (resume) return registerAutomaticResume({
      chat,
      registration: automaticResumeRegistration.current
    });
  }, [resume, chat]);
  return {
    get id() {
      return chat.id;
    },
    messages,
    setMessages,
    sendMessage: chat.sendMessage,
    regenerate: chat.regenerate,
    clearError: chat.clearError,
    stop: chat.stop,
    error,
    resumeStream: chat.resumeStream,
    status,
    /**
    * @deprecated Use `addToolOutput` instead.
    */
    addToolResult: chat.addToolOutput,
    addToolOutput: chat.addToolOutput,
    addToolApprovalResponse: chat.addToolApprovalResponse,
    experimental_queuedMessages,
    experimental_removeQueuedMessage: chat.experimental_removeQueuedMessage,
    experimental_sendQueuedMessageNow: chat.experimental_sendQueuedMessageNow
  };
}
function useCompletion({ api = "/api/completion", id, initialCompletion = "", initialInput = "", credentials, headers, body, streamProtocol = "data", fetch: fetch2, onFinish, onError, throttle: throttleWait, experimental_throttle } = {}) {
  const throttleWaitMs = throttleWait ?? experimental_throttle;
  const hookId = (0, import_react4.useId)();
  const completionId = id || hookId;
  const { data, mutate: mutate2 } = useSWR([api, completionId], null, { fallbackData: initialCompletion });
  const { data: isLoading = false, mutate: mutateLoading } = useSWR([completionId, "loading"], null);
  const [error, setError] = (0, import_react4.useState)(void 0);
  const completion = data;
  const abortControllerRef = (0, import_react4.useRef)(null);
  const requestIdRef = (0, import_react4.useRef)(0);
  const extraMetadataRef = (0, import_react4.useRef)({
    credentials,
    headers,
    body
  });
  (0, import_react4.useEffect)(() => {
    extraMetadataRef.current = {
      credentials,
      headers,
      body
    };
  }, [
    credentials,
    headers,
    body
  ]);
  const triggerRequest = (0, import_react4.useCallback)(async (prompt, options) => {
    const requestId = ++requestIdRef.current;
    return callCompletionApi({
      api,
      prompt,
      credentials: extraMetadataRef.current.credentials,
      headers: {
        ...normalizeHeaders(extraMetadataRef.current.headers),
        ...normalizeHeaders(options == null ? void 0 : options.headers)
      },
      body: {
        ...extraMetadataRef.current.body,
        ...options == null ? void 0 : options.body
      },
      streamProtocol,
      fetch: fetch2,
      setCompletion: throttle((completion2) => {
        if (requestIdRef.current === requestId) mutate2(completion2, false);
      }, throttleWaitMs),
      setLoading: mutateLoading,
      setError,
      setAbortController: (controller) => {
        abortControllerRef.current = controller;
      },
      getAbortController: () => abortControllerRef.current,
      onFinish,
      onError
    });
  }, [
    mutate2,
    mutateLoading,
    api,
    extraMetadataRef,
    onFinish,
    onError,
    setError,
    streamProtocol,
    fetch2,
    throttleWaitMs
  ]);
  const stop = (0, import_react4.useCallback)(() => {
    var _a3;
    (_a3 = abortControllerRef.current) == null ? void 0 : _a3.abort();
  }, []);
  const setCompletion = (0, import_react4.useCallback)((completion2) => {
    mutate2(completion2, false);
  }, [mutate2]);
  const complete = (0, import_react4.useCallback)(async (prompt, options) => {
    return triggerRequest(prompt, options);
  }, [triggerRequest]);
  const [input, setInput] = (0, import_react4.useState)(initialInput);
  const handleSubmit = (0, import_react4.useCallback)((event) => {
    var _a3;
    (_a3 = event == null ? void 0 : event.preventDefault) == null ? void 0 : _a3.call(event);
    if (!input) return;
    const result = complete(input);
    setInput("");
    return result;
  }, [
    input,
    complete,
    setInput
  ]);
  return {
    completion,
    complete,
    error,
    setCompletion,
    stop,
    input,
    setInput,
    handleInputChange: (0, import_react4.useCallback)((e) => {
      setInput(e.target.value);
    }, [setInput]),
    handleSubmit,
    isLoading
  };
}
var useIsomorphicLayoutEffect2 = typeof window === "undefined" ? import_react4.useEffect : import_react4.useLayoutEffect;
var RealtimeStore = /* @__PURE__ */ (() => class RealtimeStore extends AbstractRealtimeSession {
  constructor(..._args) {
    super(..._args);
    this.state = {
      status: "disconnected",
      messages: [],
      events: [],
      isCapturing: false,
      isPlaying: false
    };
    this.callbacks = {
      status: /* @__PURE__ */ new Set(),
      messages: /* @__PURE__ */ new Set(),
      events: /* @__PURE__ */ new Set(),
      isCapturing: /* @__PURE__ */ new Set(),
      isPlaying: /* @__PURE__ */ new Set(),
      session: /* @__PURE__ */ new Set()
    };
  }
  get status() {
    return this.state.status;
  }
  get messages() {
    return this.state.messages;
  }
  get events() {
    return this.state.events;
  }
  get isCapturing() {
    return this.state.isCapturing;
  }
  get isPlaying() {
    return this.state.isPlaying;
  }
  get session() {
    return this.state.session;
  }
  subscribe(key, onChange) {
    this.callbacks[key].add(onChange);
    return () => {
      this.callbacks[key].delete(onChange);
    };
  }
  setState(key, value) {
    this.state = {
      ...this.state,
      [key]: value
    };
    this.callbacks[key].forEach((callback) => callback());
  }
})();
function useRealtime(options) {
  const ownerRef = (0, import_react4.useRef)(null);
  const { model, api, startupTimeoutMs, closeTimeoutMs, rtcDisconnectTimeoutMs, sessionConfig, sampleRate, maxEvents, maxPlaybackBufferSeconds, onToolCall, onEvent, onError } = options;
  const { token, websocket, session: sessionEndpoint, provider: providerEndpoint } = api;
  const protocols = JSON.stringify(api.protocols ?? []);
  const rt = (0, import_react4.useMemo)(() => {
    const store = new RealtimeStore({
      model,
      api: token != null ? { token } : providerEndpoint != null ? { provider: providerEndpoint } : sessionEndpoint != null ? { session: sessionEndpoint } : {
        websocket,
        protocols: secureJsonParse(protocols)
      },
      startupTimeoutMs,
      closeTimeoutMs,
      rtcDisconnectTimeoutMs,
      sessionConfig,
      sampleRate,
      maxEvents,
      maxPlaybackBufferSeconds,
      onEvent: (...args) => {
        var _a3, _b, _c;
        return ((_a3 = ownerRef.current) == null ? void 0 : _a3.store) === store ? (_c = (_b = ownerRef.current).onEvent) == null ? void 0 : _c.call(_b, ...args) : void 0;
      },
      onError: (...args) => {
        var _a3, _b, _c;
        return ((_a3 = ownerRef.current) == null ? void 0 : _a3.store) === store ? (_c = (_b = ownerRef.current).onError) == null ? void 0 : _c.call(_b, ...args) : void 0;
      }
    });
    return store;
  }, [
    model,
    token,
    sessionEndpoint,
    providerEndpoint,
    websocket,
    protocols,
    startupTimeoutMs,
    closeTimeoutMs,
    rtcDisconnectTimeoutMs,
    sessionConfig,
    sampleRate,
    maxEvents,
    maxPlaybackBufferSeconds
  ]);
  (0, import_react4.useInsertionEffect)(() => {
    ownerRef.current = {
      store: rt,
      onToolCall,
      onEvent,
      onError
    };
    rt.onToolCall = onToolCall == null ? void 0 : (...args) => {
      var _a3, _b, _c;
      return ((_a3 = ownerRef.current) == null ? void 0 : _a3.store) === rt ? (_c = (_b = ownerRef.current).onToolCall) == null ? void 0 : _c.call(_b, ...args) : void 0;
    };
    return () => {
      ownerRef.current = null;
    };
  });
  useIsomorphicLayoutEffect2(() => {
    return () => rt.dispose();
  }, [rt]);
  const actions = (0, import_react4.useMemo)(() => {
    const current = () => {
      if (ownerRef.current == null) throw new Error("Realtime controls require a mounted hook");
      return ownerRef.current.store;
    };
    return {
      connect: async (options2) => {
        const store = current();
        return options2 == null ? store.connect() : store.connect(options2);
      },
      close: async (options2) => current().close(options2),
      resumePlayback: async () => current().resumePlayback(),
      resumeAudioCapture: async () => current().resumeAudioCapture(),
      disconnect: () => current().disconnect(),
      addToolOutput: (callId, result) => current().addToolOutput(callId, result),
      sendEvent: (event) => current().sendEvent(event),
      sendTextMessage: (text) => current().sendTextMessage(text),
      sendAudio: (audio) => current().sendAudio(audio),
      commitAudio: () => current().commitAudio(),
      clearAudioBuffer: () => current().clearAudioBuffer(),
      requestResponse: (options2) => current().requestResponse(options2),
      cancelResponse: () => current().cancelResponse(),
      startAudioCapture: (stream) => current().startAudioCapture(stream),
      stopAudioCapture: () => current().stopAudioCapture(),
      stopPlayback: () => current().stopPlayback()
    };
  }, []);
  return {
    status: (0, import_react4.useSyncExternalStore)((0, import_react4.useCallback)((cb) => rt.subscribe("status", cb), [rt]), () => rt.status, () => rt.status),
    messages: (0, import_react4.useSyncExternalStore)((0, import_react4.useCallback)((cb) => rt.subscribe("messages", cb), [rt]), () => rt.messages, () => rt.messages),
    events: (0, import_react4.useSyncExternalStore)((0, import_react4.useCallback)((cb) => rt.subscribe("events", cb), [rt]), () => rt.events, () => rt.events),
    isCapturing: (0, import_react4.useSyncExternalStore)((0, import_react4.useCallback)((cb) => rt.subscribe("isCapturing", cb), [rt]), () => rt.isCapturing, () => rt.isCapturing),
    isPlaying: (0, import_react4.useSyncExternalStore)((0, import_react4.useCallback)((cb) => rt.subscribe("isPlaying", cb), [rt]), () => rt.isPlaying, () => rt.isPlaying),
    session: (0, import_react4.useSyncExternalStore)((0, import_react4.useCallback)((cb) => rt.subscribe("session", cb), [rt]), () => rt.session, () => rt.session),
    ...actions
  };
}
var experimental_useRealtime = useRealtime;
var MCP_APP_PROTOCOL_VERSION = "2026-01-26";
function isJsonRpcMessage(value) {
  return value != null && typeof value === "object" && !Array.isArray(value) && "jsonrpc" in value && value.jsonrpc === "2.0";
}
function isRequest(message) {
  return "method" in message && "id" in message;
}
function isNotification(message) {
  return "method" in message && !("id" in message);
}
function toError(error) {
  return error instanceof Error ? error : new Error(String(error));
}
function assertToolCallParams(params) {
  if (!isJSONObject(params) || typeof params.name !== "string") throw new Error("Invalid tools/call params");
  return {
    name: params.name,
    arguments: isJSONObject(params.arguments) ? params.arguments : void 0
  };
}
function assertResourceReadParams(params) {
  if (!isJSONObject(params) || typeof params.uri !== "string") throw new Error("Invalid resources/read params");
  if (!params.uri.startsWith("ui://")) throw new Error(`resources/read is limited to ui:// resources: ${params.uri}`);
  return { uri: params.uri };
}
function assertOpenLinkParams(params) {
  if (!isJSONObject(params) || typeof params.url !== "string") throw new Error("Invalid ui/open-link params");
  let scheme;
  try {
    scheme = new URL(params.url).protocol;
  } catch {
    throw new Error(`Invalid ui/open-link url: ${params.url}`);
  }
  if (scheme !== "https:" && scheme !== "http:" && scheme !== "mailto:") throw new Error(`Disallowed ui/open-link scheme: ${scheme}`);
  return { url: params.url };
}
function assertDisplayModeParams(params) {
  if (!isJSONObject(params) || params.mode !== "inline" && params.mode !== "fullscreen" && params.mode !== "pip") throw new Error("Invalid ui/request-display-mode params");
  return { mode: params.mode };
}
var MCPAppBridge = class {
  constructor({ targetWindow, targetOrigin = "*", handlers = {}, hostInfo = {
    name: "ai-sdk-react",
    version: "1.0.0"
  }, hostContext = { displayMode: "inline" } }) {
    this.initialized = false;
    this.pendingNotifications = [];
    this.nextRequestId = 0;
    this.pendingResponses = /* @__PURE__ */ new Map();
    this.targetWindow = targetWindow;
    this.targetOrigin = targetOrigin;
    this.handlers = handlers;
    this.hostInfo = hostInfo;
    this.hostContext = hostContext;
  }
  /**
  * Replaces the callbacks used to serve iframe requests.
  */
  setHandlers(handlers) {
    this.handlers = handlers;
  }
  /**
  * Updates host context and notifies the iframe after initialization.
  *
  * @example
  * ```ts
  * bridge.setHostContext({ theme: 'dark', displayMode: 'inline' });
  * ```
  */
  setHostContext(hostContext) {
    this.hostContext = hostContext;
    this.sendNotification({
      method: "ui/notifications/host-context-changed",
      params: hostContext
    });
  }
  /**
  * Whether a `message` event came from the expected proxy window and origin.
  * The origin check is skipped only when `targetOrigin` is the `'*'` default.
  * Callers that intercept events before {@link handleMessage} share this check.
  */
  acceptsEvent(event) {
    return event.source === this.targetWindow && (this.targetOrigin === "*" || event.origin === this.targetOrigin);
  }
  /**
  * Processes one `message` event from the sandbox proxy iframe.
  */
  handleMessage(event) {
    if (!this.acceptsEvent(event) || !isJsonRpcMessage(event.data)) return;
    const message = event.data;
    if ("result" in message || "error" in message) {
      this.handleResponse(message);
      return;
    }
    if (isRequest(message)) {
      this.handleRequest(message);
      return;
    }
    if (isNotification(message)) this.handleNotification(message);
  }
  /**
  * Sends app HTML and sandbox settings to the sandbox proxy.
  */
  sendSandboxResourceReady(params) {
    this.post({
      jsonrpc: "2.0",
      method: "ui/notifications/sandbox-resource-ready",
      params
    });
  }
  /**
  * Sends final tool arguments to the MCP App.
  */
  sendToolInput(input) {
    this.sendNotification({
      method: "ui/notifications/tool-input",
      params: { arguments: input }
    });
  }
  /**
  * Sends a completed MCP tool result to the MCP App.
  */
  sendToolResult(result) {
    this.sendNotification({
      method: "ui/notifications/tool-result",
      params: result
    });
  }
  /**
  * Notifies the MCP App that the related tool call was cancelled.
  */
  sendToolCancelled(reason) {
    this.sendNotification({
      method: "ui/notifications/tool-cancelled",
      params: reason != null ? { reason } : {}
    });
  }
  /**
  * Requests graceful teardown before the host removes the iframe.
  */
  teardownResource() {
    return this.request("ui/resource-teardown", {});
  }
  /**
  * Rejects pending bridge requests and clears queued notifications.
  */
  close() {
    for (const pending of this.pendingResponses.values()) pending.reject(new Error("MCP App bridge closed"));
    this.pendingResponses.clear();
    this.pendingNotifications = [];
  }
  /**
  * Resolves or rejects a host-initiated request when the iframe responds.
  */
  handleResponse(response) {
    const pending = this.pendingResponses.get(response.id);
    if (pending == null) return;
    this.pendingResponses.delete(response.id);
    if (response.error != null) pending.reject(new Error(response.error.message));
    else pending.resolve(response.result);
  }
  /**
  * Runs a handler for an iframe request and posts the JSON-RPC response.
  */
  async handleRequest(request) {
    var _a3, _b;
    try {
      const result = await this.getRequestResult(request);
      this.post({
        jsonrpc: "2.0",
        id: request.id,
        result
      });
    } catch (error) {
      const normalizedError = toError(error);
      (_b = (_a3 = this.handlers).onError) == null ? void 0 : _b.call(_a3, normalizedError);
      this.post({
        jsonrpc: "2.0",
        id: request.id,
        error: {
          code: -32603,
          message: normalizedError.message
        }
      });
    }
  }
  /**
  * Maps supported iframe request methods to host callbacks.
  */
  async getRequestResult(request) {
    var _a3, _b, _c, _d, _e, _f;
    switch (request.method) {
      case "ui/initialize":
        return {
          protocolVersion: MCP_APP_PROTOCOL_VERSION,
          hostCapabilities: {
            ...this.handlers.callTool != null ? { serverTools: {} } : {},
            ...this.handlers.readResource != null ? { serverResources: {} } : {},
            ...this.handlers.onLog != null ? { logging: {} } : {}
          },
          hostInfo: this.hostInfo,
          hostContext: this.hostContext
        };
      case "tools/call": {
        if (this.handlers.callTool == null) throw new Error("No tools/call handler configured");
        const params = assertToolCallParams(request.params);
        if (this.handlers.allowedTools == null || !this.handlers.allowedTools.includes(params.name)) throw new Error(`Tool is not app-visible: ${params.name}`);
        return this.handlers.callTool(params);
      }
      case "resources/read":
        if (this.handlers.readResource == null) throw new Error("No resources/read handler configured");
        return this.handlers.readResource(assertResourceReadParams(request.params));
      case "resources/list":
        if (this.handlers.listResources == null) throw new Error("No resources/list handler configured");
        return this.handlers.listResources(request.params);
      case "ui/open-link":
        if (this.handlers.openLink == null) throw new Error("No ui/open-link handler configured");
        return this.handlers.openLink(assertOpenLinkParams(request.params));
      case "ui/message":
        return ((_b = (_a3 = this.handlers).sendMessage) == null ? void 0 : _b.call(_a3, request.params)) ?? {};
      case "ui/update-model-context":
        return ((_d = (_c = this.handlers).updateModelContext) == null ? void 0 : _d.call(_c, request.params)) ?? {};
      case "ui/request-display-mode":
        return ((_f = (_e = this.handlers).requestDisplayMode) == null ? void 0 : _f.call(_e, assertDisplayModeParams(request.params))) ?? { mode: this.hostContext.displayMode ?? "inline" };
      default:
        throw new Error(`Unsupported MCP App method: ${request.method}`);
    }
  }
  /**
  * Handles iframe lifecycle and telemetry notifications.
  */
  handleNotification(notification) {
    var _a3, _b, _c, _d, _e, _f, _g, _h;
    switch (notification.method) {
      case "ui/notifications/initialized":
        this.initialized = true;
        this.flushNotifications();
        (_b = (_a3 = this.handlers).onInitialized) == null ? void 0 : _b.call(_a3);
        break;
      case "ui/notifications/size-changed":
        (_d = (_c = this.handlers).onSizeChange) == null ? void 0 : _d.call(_c, notification.params);
        break;
      case "ui/notifications/request-teardown":
        (_f = (_e = this.handlers).onRequestTeardown) == null ? void 0 : _f.call(_e, notification.params);
        break;
      case "notifications/message":
        (_h = (_g = this.handlers).onLog) == null ? void 0 : _h.call(_g, notification.params);
    }
  }
  /**
  * Sends a host-to-iframe notification, queueing it until app initialization.
  */
  sendNotification(notification) {
    const message = {
      jsonrpc: "2.0",
      ...notification
    };
    if (!this.initialized && !notification.method.includes("sandbox")) {
      this.pendingNotifications.push(message);
      return;
    }
    this.post(message);
  }
  /**
  * Sends notifications that were queued before `ui/notifications/initialized`.
  */
  flushNotifications() {
    const notifications = this.pendingNotifications;
    this.pendingNotifications = [];
    for (const notification of notifications) this.post(notification);
  }
  /**
  * Sends a host-initiated JSON-RPC request to the iframe.
  */
  request(method, params) {
    const id = this.nextRequestId++;
    this.post({
      jsonrpc: "2.0",
      id,
      method,
      params
    });
    return new Promise((resolve2, reject) => {
      this.pendingResponses.set(id, {
        resolve: resolve2,
        reject
      });
    });
  }
  /**
  * Posts a JSON-RPC message to the sandbox proxy iframe.
  */
  post(message) {
    this.targetWindow.postMessage(message, this.targetOrigin);
  }
};
var ALLOWED_CSP_SCHEMES = /* @__PURE__ */ new Set(["https:", "wss:"]);
function sanitizeCSPSources(sources) {
  const result = [];
  for (const source of sources ?? []) {
    if (typeof source !== "string") continue;
    let origin;
    try {
      const url = new URL(source);
      if (!ALLOWED_CSP_SCHEMES.has(url.protocol) || url.host.length === 0 || url.host === "*") continue;
      origin = url.origin;
    } catch {
      continue;
    }
    if (/["'`\s;,]/.test(origin)) continue;
    result.push(origin);
  }
  return result;
}
function getMCPAppCSP(csp) {
  var _a3;
  if (csp == null) return;
  const connectSrc = sanitizeCSPSources(csp.connectDomains);
  const resourceSrc = sanitizeCSPSources(csp.resourceDomains);
  const frameSrc = sanitizeCSPSources(csp.frameDomains);
  return [
    "default-src 'none'",
    `base-uri ${((_a3 = csp.baseUriDomains) == null ? void 0 : _a3.length) ? sanitizeCSPSources(csp.baseUriDomains).join(" ") : "'self'"}`,
    "form-action 'none'",
    `script-src 'unsafe-inline' 'self' ${resourceSrc.join(" ")}`,
    `style-src 'unsafe-inline' 'self' ${resourceSrc.join(" ")}`,
    `connect-src 'self' ${connectSrc.join(" ")}`,
    `img-src 'self' data: ${resourceSrc.join(" ")}`,
    `font-src 'self' data: ${resourceSrc.join(" ")}`,
    `media-src 'self' data: ${resourceSrc.join(" ")}`,
    `frame-src 'self' ${frameSrc.join(" ")}`
  ].join("; ");
}
var MCP_APP_PERMISSION_FEATURES = {
  camera: "camera",
  microphone: "microphone",
  geolocation: "geolocation",
  clipboardWrite: "clipboard-write"
};
function getMCPAppAllowAttribute(permissions, allowedPermissions) {
  if (permissions == null || allowedPermissions == null) return;
  const allow = allowedPermissions.filter((permission) => Boolean(permissions[permission])).map((permission) => MCP_APP_PERMISSION_FEATURES[permission]);
  return allow.length > 0 ? allow.join("; ") : void 0;
}
function getMCPAppFromToolPart(part) {
  var _a3;
  const rawAppMetadata = (_a3 = part.toolMetadata) == null ? void 0 : _a3.app;
  const appMetadata = isJSONObject(rawAppMetadata) ? rawAppMetadata : void 0;
  if (appMetadata == null || appMetadata.mimeType !== "text/html;profile=mcp-app" || typeof appMetadata.resourceUri !== "string" || !appMetadata.resourceUri.startsWith("ui://") || appMetadata.visibility != null && (!Array.isArray(appMetadata.visibility) || appMetadata.visibility.some((value) => value !== "model" && value !== "app"))) return;
  return appMetadata;
}
function normalizeMCPAppToolResult(output) {
  if (output != null && typeof output === "object" && "content" in output) return output;
  return {
    content: [],
    structuredContent: output
  };
}
function deriveTargetOrigin(url) {
  const location = typeof window !== "undefined" ? window.location : void 0;
  try {
    return new URL(url, location == null ? void 0 : location.href).origin;
  } catch {
    return (location == null ? void 0 : location.origin) ?? "null";
  }
}
function sendToolState({ bridge, input, output }) {
  if (bridge == null) return;
  if (input !== void 0) bridge.sendToolInput(input);
  if (output !== void 0) bridge.sendToolResult(normalizeMCPAppToolResult(output));
}
function MCPAppFrame({ app, resource, input, output, sandbox, handlers, hostInfo, hostContext }) {
  var _a3, _b;
  const iframeRef = (0, import_react4.useRef)(null);
  const bridgeRef = (0, import_react4.useRef)(void 0);
  const inputRef = (0, import_react4.useRef)(input);
  const outputRef = (0, import_react4.useRef)(output);
  const hostContextRef = (0, import_react4.useRef)(hostContext);
  const initializedRef = (0, import_react4.useRef)(false);
  inputRef.current = input;
  outputRef.current = output;
  hostContextRef.current = hostContext;
  const sandboxUrl = String(sandbox.url);
  const targetOrigin = sandbox.targetOrigin ?? deriveTargetOrigin(sandboxUrl);
  const resourceCSP = getMCPAppCSP((_a3 = resource.meta) == null ? void 0 : _a3.csp);
  const resourceAllow = getMCPAppAllowAttribute((_b = resource.meta) == null ? void 0 : _b.permissions, sandbox.allowedPermissions);
  const innerSandbox = sandbox.innerSandbox ?? "allow-scripts allow-forms";
  const bridgeHandlers = (0, import_react4.useMemo)(() => ({
    ...handlers,
    onInitialized: () => {
      var _a4;
      initializedRef.current = true;
      (_a4 = handlers == null ? void 0 : handlers.onInitialized) == null ? void 0 : _a4.call(handlers);
      sendToolState({
        bridge: bridgeRef.current,
        input: inputRef.current,
        output: outputRef.current
      });
    }
  }), [handlers]);
  const bridgeHandlersRef = (0, import_react4.useRef)(bridgeHandlers);
  bridgeHandlersRef.current = bridgeHandlers;
  (0, import_react4.useEffect)(() => {
    var _a4;
    const targetWindow = (_a4 = iframeRef.current) == null ? void 0 : _a4.contentWindow;
    if (targetWindow == null) return;
    initializedRef.current = false;
    const bridge = new MCPAppBridge({
      targetWindow,
      targetOrigin,
      handlers: bridgeHandlersRef.current,
      hostInfo,
      hostContext: hostContextRef.current
    });
    bridgeRef.current = bridge;
    const onMessage = (event) => {
      var _a5;
      if (!bridge.acceptsEvent(event)) return;
      if (((_a5 = event.data) == null ? void 0 : _a5.jsonrpc) === "2.0" && event.data.method === "ui/notifications/sandbox-proxy-ready") {
        bridge.sendSandboxResourceReady({
          html: resource.html,
          csp: resourceCSP,
          sandbox: innerSandbox,
          allow: resourceAllow
        });
        return;
      }
      bridge.handleMessage(event);
    };
    window.addEventListener("message", onMessage);
    return () => {
      initializedRef.current = false;
      window.removeEventListener("message", onMessage);
      bridge.teardownResource().catch(() => {
      });
      bridge.close();
      bridgeRef.current = void 0;
    };
  }, [
    hostInfo,
    innerSandbox,
    resource.html,
    resourceAllow,
    resourceCSP,
    sandboxUrl,
    targetOrigin
  ]);
  (0, import_react4.useEffect)(() => {
    var _a4;
    (_a4 = bridgeRef.current) == null ? void 0 : _a4.setHandlers(bridgeHandlers);
  }, [bridgeHandlers]);
  (0, import_react4.useEffect)(() => {
    var _a4;
    if (hostContext != null) (_a4 = bridgeRef.current) == null ? void 0 : _a4.setHostContext(hostContext);
  }, [hostContext]);
  (0, import_react4.useEffect)(() => {
    var _a4;
    if (initializedRef.current && input !== void 0) (_a4 = bridgeRef.current) == null ? void 0 : _a4.sendToolInput(input);
  }, [input]);
  (0, import_react4.useEffect)(() => {
    var _a4;
    if (initializedRef.current && output !== void 0) (_a4 = bridgeRef.current) == null ? void 0 : _a4.sendToolResult(normalizeMCPAppToolResult(output));
  }, [output]);
  return (0, import_jsx_runtime.jsx)("iframe", {
    ref: iframeRef,
    title: "MCP App",
    "aria-label": sandbox.title ?? app.resourceUri,
    src: sandboxUrl,
    className: sandbox.className,
    style: sandbox.style,
    allow: resourceAllow,
    sandbox: sandbox.outerSandbox ?? "allow-scripts allow-same-origin allow-forms"
  });
}
function getToolPartOutput(part) {
  return part.state === "output-available" ? part.output : void 0;
}
function getToolPartInput(part) {
  return part.state === "input-available" || part.state === "output-available" ? part.input : void 0;
}
function MCPAppRenderer({ part, sandbox, resource: resourceProp, loadResource, handlers, hostInfo, hostContext, fallback = null }) {
  const app = getMCPAppFromToolPart(part);
  const [cachedApp, setCachedApp] = (0, import_react4.useState)();
  const [loadedResource, setLoadedResource] = (0, import_react4.useState)();
  (0, import_react4.useEffect)(() => {
    if (app != null) setCachedApp((previous) => (previous == null ? void 0 : previous.resourceUri) === app.resourceUri ? previous : app);
  }, [app == null ? void 0 : app.resourceUri]);
  const appForRender = app ?? cachedApp;
  (0, import_react4.useEffect)(() => {
    if (appForRender == null || resourceProp != null || loadResource == null) return;
    let cancelled = false;
    const resourceUri = appForRender.resourceUri;
    loadResource(appForRender).then((resource2) => {
      if (!cancelled) setLoadedResource({
        resourceUri,
        resource: resource2
      });
    }).catch((error2) => {
      if (!cancelled) setLoadedResource({
        resourceUri,
        error: error2 instanceof Error ? error2 : new Error(String(error2))
      });
    });
    return () => {
      cancelled = true;
    };
  }, [
    appForRender == null ? void 0 : appForRender.resourceUri,
    loadResource,
    resourceProp
  ]);
  const loadedResourceForApp = (loadedResource == null ? void 0 : loadedResource.resourceUri) === (appForRender == null ? void 0 : appForRender.resourceUri) ? loadedResource : void 0;
  const resource = resourceProp ?? (loadedResourceForApp == null ? void 0 : loadedResourceForApp.resource);
  const error = resourceProp == null ? loadedResourceForApp == null ? void 0 : loadedResourceForApp.error : void 0;
  if (appForRender == null || error != null || resource == null) return fallback;
  return (0, import_jsx_runtime.jsx)(MCPAppFrame, {
    app: appForRender,
    resource,
    input: getToolPartInput(part),
    output: getToolPartOutput(part),
    sandbox,
    handlers,
    hostInfo,
    hostContext
  });
}
var experimental_MCPAppRenderer = MCPAppRenderer;
var experimental_useObject = useObject;
export {
  Chat,
  MCPAppRenderer,
  experimental_MCPAppRenderer,
  experimental_useObject,
  experimental_useRealtime,
  useChat,
  useCompletion,
  useObject
};
/*! Bundled license information:

use-sync-external-store/cjs/use-sync-external-store-shim.development.js:
  (**
   * @license React
   * use-sync-external-store-shim.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.development.js:
  (**
   * @license React
   * react-jsx-runtime.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=@ai-sdk_react.js.map
