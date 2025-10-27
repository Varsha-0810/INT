/*import { createStore } from 'redux';

// Initial state
const initialState = {
  students: [
    { id: 1, name: 'Alice', marks: 85 },
    { id: 2, name: 'Bob', marks: 92 },
    { id: 3, name: 'Charlie', marks: 78 },
    { id: 4, name: 'Diana', marks: 88 },
    { id: 5, name: 'Eve', marks: 95 }
  ],
  sortOrder: 'none'
};

// Actions
export const SORT_ASCENDING = 'SORT_ASCENDING';
export const SORT_DESCENDING = 'SORT_DESCENDING';

// Action creators
export const sortAscending = () => ({ type: SORT_ASCENDING });
export const sortDescending = () => ({ type: SORT_DESCENDING });

// Reducer
const studentReducer = (state = initialState, action) => {
  switch (action.type) {
    case SORT_ASCENDING:
      return {
        ...state,
        students: [...state.students].sort((a, b) => a.marks - b.marks),
        sortOrder: 'ascending'
      };
    case SORT_DESCENDING:
      return {
        ...state,
        students: [...state.students].sort((a, b) => b.marks - a.marks),
        sortOrder: 'descending'
      };
    default:
      return state;
  }
};

// Store
export const store = createStore(studentReducer);*/