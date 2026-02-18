<template>
  <div>
    <v-dialog v-model="internalValue" scrollable :persistent="persistent" :overlay="false" :max-width="maxWidth"
      transition="dialog-transition">
      <v-card style="background-color: transparent" elevation="0">
        <v-card-text class="d-flex justify-center pt-4">
          <!-- <v-row justify="start" align="center">
            <v-col cols="3" align="center">
              <v-progress-circular indeterminate color="primary" />
            </v-col>
            <v-col cols="6">
              <h3 class="lao-font pt-2">Loading...</h3>
            </v-col>
          </v-row> -->
          <v-progress-circular :size="100" :width="8" indeterminate color="primary">
            <img src="../assets/images/ldb-logo.png" width="100" height="100" contain />
          </v-progress-circular>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  props: {
    modelValue: {
      type: Boolean,
      default: false,
    },
    maxWidth: {
      type: [String, Number],
      default: 600,
    },
    persistent: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    internalValue: {
      get() {
        return this.modelValue;
      },
      set(val) {
        this.$emit("update:modelValue", val);
      },
    },
  },
};
</script>
