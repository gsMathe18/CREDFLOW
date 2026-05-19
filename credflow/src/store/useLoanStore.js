import { create } from "zustand";

const savedData =
  JSON.parse(
    localStorage.getItem(
      "credflow-data"
    )
  ) || {};

const useLoanStore = create((set) => ({

  /* =========================
        STEP STATE
  ========================= */

  currentStep:
    savedData.currentStep || 1,

  /* =========================
        FORM DATA
  ========================= */

  formData:
    savedData.formData || {},

  /* =========================
        SET CURRENT STEP
  ========================= */

  setCurrentStep: (step) =>
    set((state) => {

      const updatedState = {

        ...state,

        currentStep: step,
      };

      localStorage.setItem(
        "credflow-data",
        JSON.stringify(updatedState)
      );

      return updatedState;
    }),

  /* =========================
        UPDATE FORM DATA
  ========================= */

  updateFormData: (data) =>
    set((state) => {

      const updatedState = {

        ...state,

        formData: {
          ...state.formData,
          ...data,
        },
      };

      localStorage.setItem(
        "credflow-data",
        JSON.stringify(updatedState)
      );

      return updatedState;
    }),

  /* =========================
        NEXT STEP
  ========================= */

  nextStep: () =>
    set((state) => {

      const updatedState = {

        ...state,

        currentStep:
          state.currentStep + 1,
      };

      localStorage.setItem(
        "credflow-data",
        JSON.stringify(updatedState)
      );

      return updatedState;
    }),

  /* =========================
        PREVIOUS STEP
  ========================= */

  prevStep: () =>
    set((state) => {

      const updatedState = {

        ...state,

        currentStep:
          state.currentStep - 1,
      };

      localStorage.setItem(
        "credflow-data",
        JSON.stringify(updatedState)
      );

      return updatedState;
    }),

  /* =========================
        RESET APPLICATION
  ========================= */

  resetApplication: () =>
    set(() => {

      localStorage.removeItem(
        "credflow-data"
      );

      return {

        currentStep: 1,

        formData: {},
      };
    }),
}));

export default useLoanStore;