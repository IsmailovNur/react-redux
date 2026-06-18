import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface CalculatorState {
  expression: string;
  result: string;
  isError: boolean;
}

const initialState: CalculatorState = {
  expression: '',
  result: '',
  isError: false,
};

const MAX_LENGTH = 14;

const calculatorSlice = createSlice({
  name: 'calculator',
  initialState,
  reducers: {

    clickKey: (state, action: PayloadAction<string>) => {
      if (state.isError) {
        state.expression = '';
        state.result = '';
        state.isError = false;
      }

      if (state.expression.length >= MAX_LENGTH) {
        return;
      }

      state.expression += action.payload;
    },

    clickBackspace: (state) => {
      if (state.isError) {
        state.expression = '';
        state.isError = false;
        return;
      }
      state.expression = state.expression.slice(0, -1);
    },

    clickClear: (state) => {
      state.expression = '';
      state.result = '';
      state.isError = false;
    },

    clickEqual: (state) => {
      if (!state.expression) return;
      try {
        const evaluate = new Function(`return ${state.expression}`)();

        if (evaluate === undefined || isNaN(evaluate) || !isFinite(evaluate)) {
          throw new Error();
        }

        state.result = String(evaluate);
        state.expression = String(evaluate);
      } catch (error) {
        state.expression = '';
        state.result = '';
        state.isError = true;
        console.error(error);
      }
    },
  },
});

export const CalculatorReducer = calculatorSlice.reducer;
export const {
  clickKey,
  clickBackspace,
  clickClear,
  clickEqual
} = calculatorSlice.actions;
