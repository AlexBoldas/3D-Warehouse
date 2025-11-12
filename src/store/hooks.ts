import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => {
  const dispatch = useDispatch<AppDispatch>();
  console.log('🪝 useAppDispatch called, dispatch function:', typeof dispatch);
  return dispatch;
};

// Typed version of useSelector
export const useAppSelector = <TSelected = unknown>(
  selector: (state: RootState) => TSelected,
  equalityFn?: (left: TSelected, right: TSelected) => boolean
): TSelected => {
  return useSelector<RootState, TSelected>(selector, equalityFn);
};

