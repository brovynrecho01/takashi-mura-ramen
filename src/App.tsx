import { useCallback, useEffect, useRef, useState } from 'react';
import { TopHud } from './components/TopHud';
import { IngredientTray } from './components/IngredientTray';
import { RamenBowl } from './components/RamenBowl';
import { ThermalReceipt } from './components/ThermalReceipt';
import { StoreFooter } from './components/StoreFooter';
import {
  BowlState,
  CHEF_PRESET_IDS,
  MENU_BY_ID,
  MenuItem,
  OrderType,
  SpiceLevel,
} from './data/menu';

const INITIAL_BOWL: BowlState = {
  broth: null,
  noodle: null,
  toppings: {},
};

export default function App() {
  const [bowl, setBowl] = useState<BowlState>(INITIAL_BOWL);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [bounceKey, setBounceKey] = useState(0);
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>('Sedang');
  const [orderType, setOrderType] = useState<OrderType>('Dine-In');
  const [isDragOverBowl, setIsDragOverBowl] = useState(false);
  const [draggedItem, setDraggedItem] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isAnimatingChef, setIsAnimatingChef] = useState(false);

  const bowlRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const chefTimersRef = useRef<number[]>([]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const clearChefTimers = useCallback(() => {
    for (const id of chefTimersRef.current) {
      window.clearTimeout(id);
    }
    chefTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      clearChefTimers();
    };
  }, [clearChefTimers]);

  const triggerBowlSpin = useCallback((deltaAngle = 52) => {
    setRotationAngle((prev) => prev + deltaAngle);
    setBounceKey((prev) => prev + 1);
  }, []);

  const handleDropItem = useCallback(
    (item: MenuItem) => {
      if (item.category === 'broth') {
        setBowl((prev) => {
          const replaced = prev.broth && prev.broth.id !== item.id;
          showToast(replaced ? `Kuah diganti ke ${item.name}` : `+ ${item.name}`);
          return { ...prev, broth: item };
        });
        triggerBowlSpin(52);
        return;
      }

      if (item.category === 'noodle') {
        setBowl((prev) => {
          const replaced = prev.noodle && prev.noodle.id !== item.id;
          showToast(replaced ? `Mie diganti ke ${item.name}` : `+ ${item.name}`);
          return { ...prev, noodle: item };
        });
        triggerBowlSpin(52);
        return;
      }

      // Topping: allow up to 3x quantity per topping
      setBowl((prev) => {
        const currentQty = prev.toppings[item.id] ?? 0;
        if (currentQty >= 3) {
          showToast(`Maksimal 3× ${item.shortName}`);
          return prev;
        }
        const nextQty = currentQty + 1;
        showToast(nextQty > 1 ? `+ ${item.shortName} (×${nextQty})` : `+ ${item.name}`);
        triggerBowlSpin(48);
        return {
          ...prev,
          toppings: {
            ...prev.toppings,
            [item.id]: nextQty,
          },
        };
      });
    },
    [showToast, triggerBowlSpin]
  );

  const handleDragHoverBowl = useCallback((isOver: boolean, item: MenuItem | null) => {
    setIsDragOverBowl(isOver);
    setDraggedItem(item);
  }, []);

  const handleChefRecommendation = useCallback(() => {
    clearChefTimers();
    setIsAnimatingChef(true);
    setBowl(INITIAL_BOWL);
    showToast('Meracik Favorit Chef (Paket Hemat Rp65rb)...');

    CHEF_PRESET_IDS.forEach((id, index) => {
      const timerId = window.setTimeout(() => {
        const item = MENU_BY_ID[id];
        if (!item) return;

        setBowl((prev) => {
          if (item.category === 'broth') return { ...prev, broth: item };
          if (item.category === 'noodle') return { ...prev, noodle: item };
          return {
            ...prev,
            toppings: { ...prev.toppings, [item.id]: 1 },
          };
        });
        triggerBowlSpin(46);

        if (index === CHEF_PRESET_IDS.length - 1) {
          setIsAnimatingChef(false);
          showToast('Racikan Favorit Chef siap! Total Rp65.000');
        }
      }, 180 + index * 240);

      chefTimersRef.current.push(timerId);
    });
  }, [clearChefTimers, showToast, triggerBowlSpin]);

  const handleResetBowl = useCallback(() => {
    clearChefTimers();
    setIsAnimatingChef(false);
    setBowl(INITIAL_BOWL);
    setRotationAngle((prev) => prev - 45);
    showToast('Mangkuk dikosongkan');
  }, [clearChefTimers, showToast]);

  const handleRemoveBroth = useCallback(() => {
    setBowl((prev) => ({ ...prev, broth: null }));
    showToast('Kuah dihapus');
  }, [showToast]);

  const handleRemoveNoodle = useCallback(() => {
    setBowl((prev) => ({ ...prev, noodle: null }));
    showToast('Mie dihapus');
  }, [showToast]);

  const handleAdjustTopping = useCallback((toppingId: string, delta: number) => {
    setBowl((prev) => {
      const next = (prev.toppings[toppingId] ?? 0) + delta;
      const updated = { ...prev.toppings };
      if (next <= 0) {
        delete updated[toppingId];
      } else {
        updated[toppingId] = Math.min(next, 3);
      }
      return { ...prev, toppings: updated };
    });
  }, []);

  const handleRemoveTopping = useCallback(
    (toppingId: string) => {
      const item = MENU_BY_ID[toppingId];
      setBowl((prev) => {
        const updated = { ...prev.toppings };
        delete updated[toppingId];
        return { ...prev, toppings: updated };
      });
      if (item) showToast(`${item.shortName} dihapus`);
    },
    [showToast]
  );

  const isEmpty =
    !bowl.broth &&
    !bowl.noodle &&
    Object.values(bowl.toppings).every((q) => q <= 0);

  return (
    <div className="wood-counter-bg relative flex min-h-screen flex-col overflow-x-hidden">
      {/* Top Minimalist Yatai HUD */}
      <TopHud
        onChefRecommendation={handleChefRecommendation}
        onResetBowl={handleResetBowl}
        isEmpty={isEmpty}
        isAnimatingChef={isAnimatingChef}
      />

      {/* Main 3-Panel Top-Down Counter Workspace */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center gap-8 px-4 py-5 lg:grid lg:grid-cols-[minmax(350px,1fr)_minmax(340px,1.05fr)_minmax(310px,360px)] lg:items-center lg:gap-4 lg:px-6 lg:py-4 xl:gap-8">
        {/* Panel Kiri: Circular Wooden Ingredient Tray */}
        <div className="flex w-full justify-center overflow-visible">
          <IngredientTray
            bowl={bowl}
            bowlRef={bowlRef}
            onDropItem={handleDropItem}
            onDragHoverBowl={handleDragHoverBowl}
          />
        </div>

        {/* Panel Tengah: Interactive 2.5D Ramen Bowl */}
        <div className="flex w-full justify-center">
          <RamenBowl
            bowl={bowl}
            bowlRef={bowlRef}
            rotationAngle={rotationAngle}
            bounceKey={bounceKey}
            isDragOver={isDragOverBowl}
            draggedItem={draggedItem}
            toastMessage={toastMessage}
          />
        </div>

        {/* Panel Kanan: Dynamic 2.5D Thermal Paper Receipt */}
        <div className="flex w-full justify-center pb-4 lg:pb-0">
          <ThermalReceipt
            bowl={bowl}
            spiceLevel={spiceLevel}
            orderType={orderType}
            onChangeSpiceLevel={setSpiceLevel}
            onChangeOrderType={setOrderType}
            onRemoveBroth={handleRemoveBroth}
            onRemoveNoodle={handleRemoveNoodle}
            onAdjustTopping={handleAdjustTopping}
            onRemoveTopping={handleRemoveTopping}
          />
        </div>
      </main>

      {/* Offline Store Info Footer */}
      <StoreFooter />
    </div>
  );
}
