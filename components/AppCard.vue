<template>
  <div
    :class="[
      'bg-white rounded-xl border border-slate-200',
      { 'shadow-sm': shadow },
      { 'overflow-hidden': !noOverflow },
    ]"
  >
    <div
      v-if="title || $slots.header"
      :class="[
        'px-6 py-4 border-b border-slate-200',
        headerClass,
        { 'bg-slate-50': headerBg },
      ]"
    >
      <slot name="header">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <slot name="header-icon" />
            <div>
              <h3 class="font-bold text-slate-800">{{ title }}</h3>
              <p v-if="subtitle" class="text-sm text-slate-500">
                {{ subtitle }}
              </p>
            </div>
          </div>
          <slot name="header-actions" />
        </div>
      </slot>
    </div>

    <div :class="['p-6', bodyClass]">
      <slot />
    </div>

    <div
      v-if="$slots.footer"
      :class="['px-6 py-4 border-t border-slate-200 bg-slate-50', footerClass]"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: "",
  },
  subtitle: {
    type: String,
    default: "",
  },
  shadow: {
    type: Boolean,
    default: true,
  },
  headerBg: {
    type: Boolean,
    default: false,
  },
  noOverflow: {
    type: Boolean,
    default: false,
  },
  headerClass: {
    type: String,
    default: "",
  },
  bodyClass: {
    type: String,
    default: "",
  },
  footerClass: {
    type: String,
    default: "",
  },
});
</script>
