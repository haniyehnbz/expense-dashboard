import { sortTransactionsByDate } from '../utils/jalaliDate.js';
function transactionReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return sortTransactionsByDate([action.payload, ...state]);

    case 'DELETE_TRANSACTION':
      return state.filter((item) => item.id !== action.payload);

    case 'EDIT_TRANSACTION':
      return sortTransactionsByDate(
        state.map((item) =>
          item.id === action.payload.id ? action.payload : item
        )
      );

    default:
      return state;
  }
}

export default transactionReducer;
