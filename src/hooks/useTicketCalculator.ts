import { useState, useMemo, useCallback } from 'react';
import { AppScreen, TicketSelection, PriceSummary } from '../types';
import { museums } from '../data/museums';

const getDefaultDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
};

const initialSelection: TicketSelection = {
  museumId: '',
  adultCount: 0,
  childCount: 0,
  seniorCount: 0,
  visitDate: getDefaultDate(),
};

export function useTicketCalculator() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [selection, setSelection] = useState<TicketSelection>(initialSelection);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedMuseum = useMemo(
    () => museums.find((m) => m.id === selection.museumId),
    [selection.museumId]
  );

  const priceSummary = useMemo<PriceSummary>(() => {
    if (!selectedMuseum) {
      return {
        adultSubtotal: 0,
        childSubtotal: 0,
        seniorSubtotal: 0,
        totalTickets: 0,
        grandTotal: 0,
        discount: 0,
        finalTotal: 0,
      };
    }

    const adultSubtotal = selection.adultCount * selectedMuseum.adultPrice;
    const childSubtotal = selection.childCount * selectedMuseum.childPrice;
    const seniorSubtotal = selection.seniorCount * selectedMuseum.seniorPrice;
    const totalTickets = selection.adultCount + selection.childCount + selection.seniorCount;
    const grandTotal = adultSubtotal + childSubtotal + seniorSubtotal;

    // Group discount: 10% off for 5+ tickets
    const discount = totalTickets >= 5 ? grandTotal * 0.1 : 0;
    const finalTotal = grandTotal - discount;

    return {
      adultSubtotal,
      childSubtotal,
      seniorSubtotal,
      totalTickets,
      grandTotal,
      discount,
      finalTotal,
    };
  }, [selection, selectedMuseum]);

  const selectMuseum = useCallback((museumId: string) => {
    setSelection((prev) => ({ ...prev, museumId }));
    setScreen('tickets');
    setErrors({});
  }, []);

  const updateTicketCount = useCallback(
    (type: 'adultCount' | 'childCount' | 'seniorCount', delta: number) => {
      setSelection((prev) => {
        const newVal = Math.max(0, Math.min(20, prev[type] + delta));
        return { ...prev, [type]: newVal };
      });
      setErrors({});
    },
    []
  );

  const setVisitDate = useCallback((date: string) => {
    setSelection((prev) => ({ ...prev, visitDate: date }));
    setErrors({});
  }, []);

  const validateAndProceed = useCallback(() => {
    const newErrors: Record<string, string> = {};
    const totalTickets = selection.adultCount + selection.childCount + selection.seniorCount;

    if (totalTickets === 0) {
      newErrors.tickets = 'Please select at least one ticket';
    }

    if (!selection.visitDate) {
      newErrors.date = 'Please select a visit date';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selectedDate = new Date(selection.visitDate + 'T00:00:00');
      if (selectedDate < today) {
        newErrors.date = 'Visit date must be today or later';
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setScreen('summary');
    }
  }, [selection]);

  const resetAll = useCallback(() => {
    setSelection(initialSelection);
    setScreen('home');
    setErrors({});
  }, []);

  const goBack = useCallback(() => {
    if (screen === 'select') setScreen('home');
    else if (screen === 'tickets') setScreen('select');
    else if (screen === 'summary') setScreen('tickets');
  }, [screen]);

  return {
    screen,
    setScreen,
    selection,
    selectedMuseum,
    priceSummary,
    errors,
    selectMuseum,
    updateTicketCount,
    setVisitDate,
    validateAndProceed,
    resetAll,
    goBack,
  };
}
