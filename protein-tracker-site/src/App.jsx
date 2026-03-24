import React, { useMemo, useState } from "react";
import { Drumstick, Egg, Fish, GlassWater, Salad, Trash2, Plus } from "lucide-react";

const proteinDatabase = [
  { name: "חזה עוף מבושל (100 גרם)", protein: 31, calories: 165, category: "עוף" },
  { name: "כרע עוף מבושלת (יחידה)", protein: 27, calories: 215, category: "עוף" },
  { name: "שניצל עוף (100 גרם)", protein: 24, calories: 260, category: "עוף" },
  { name: "ביצה (יחידה)", protein: 6.5, calories: 78, category: "ביצים" },
  { name: "טונה במים (100 גרם)", protein: 25, calories: 116, category: "דגים" },
  { name: "סלמון מבושל (100 גרם)", protein: 22, calories: 208, category: "דגים" },
  { name: "יוגורט יווני (200 גרם)", protein: 18, calories: 146, category: "חלב" },
  { name: "קוטג׳ (100 גרם)", protein: 11, calories: 98, category: "חלב" },
  { name: "גבינה לבנה (100 גרם)", protein: 9, calories: 95, category: "חלב" },
  { name: "אבקת חלבון (סקופ)", protein: 24, calories: 120, category: "תוספים" },
  { name: "עדשים מבושלות (כוס)", protein: 18, calories: 230, category: "קטניות" },
  { name: "חומוס מבושל (כוס)", protein: 15, calories: 269, category: "קטניות" },
  { name: "טופו (100 גרם)", protein: 12, calories: 144, category: "צמחוני" },
  { name: "סטייק בקר (100 גרם)", protein: 26, calories: 250, category: "בשר" },
  { name: "שרימפס (100 גרם)", protein: 24, calories: 99, category: "דגים" },
  { name: "חלב (כוס)", protein: 8, calories: 122, category: "חלב" },
  { name: "לחם מלא (2 פרוסות)", protein: 7, calories: 160, category: "פחמימות" },
  { name: "שיבולת שועל (50 גרם)", protein: 6, calories: 190, category: "פחמימות" },
  { name: "אורז מבושל (כוס)", protein: 4, calories: 205, category: "פחמימות" },
  { name: "שקשוקה (מנה)", protein: 18, calories: 280, category: "ביצים" },
  { name: "חזה עוף על מחבת (200 גרם)", protein: 62, calories: 330, category: "עוף" },
  { name: "טוסט טונה (מנה)", protein: 28, calories: 350, category: "דגים" },
  { name: "סלט עם טונה (מנה)", protein: 30, calories: 280, category: "דגים" },
  { name: "מרק עוף תימני עם 2 כרעיים", protein: 56, calories: 520, category: "מנות" },
  { name: "חומוס עם ביצה (מנה)", protein: 20, calories: 420, category: "קטניות" },
  { name: "יוגורט עם שיבולת שועל", protein: 24, calories: 340, category: "חלב" },
];

const mealIcons = {
  "עוף": Drumstick,
  "ביצים": Egg,
  "דגים": Fish,
  "חלב": GlassWater,
  "ירקות": Salad,
  "בשר": Drumstick,
  "קטניות": Salad,
  "צמחוני": Salad,
  "פחמימות": Salad,
  "תוספים": GlassWater,
  "מנות": Drumstick,
};

function getProteinRange(weight, goal) {
  if (!weight) return { min: 0, max: 0, target: 0 };
  const ranges = {
    maintain: [1.2, 1.6],
    fat_loss: [1.6, 2.2],
    muscle_gain: [1.8, 2.4],
  };
  const [minFactor, maxFactor] = ranges[goal] || ranges.maintain;
  const min = Math.round(weight * minFactor);
  const max = Math.round(weight * maxFactor);
  const target = Math.round((min + max) / 2);
  return { min, max, target };
}

function Card({ title, children, wide = false }) {
  return (
    <section className={`card ${wide ? "wide" : ""}`}>
      {title && <h2 className="card-title">{title}</h2>}
      {children}
    </section>
  );
}

function StatBox({ label, value }) {
  return (
    <div className="stat-box">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

export default function App() {
  const [weight, setWeight] = useState(80);
  const [goal, setGoal] = useState("fat_loss");
  const [meals, setMeals] = useState([
    { food: "מרק עוף תימני עם 2 כרעיים", protein: 56, calories: 520, qty: 1, mealSlot: "צהריים" },
  ]);
  const [selectedFood, setSelectedFood] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [mealSlot, setMealSlot] = useState("צהריים");
  const [customFood, setCustomFood] = useState("");
  const [customProtein, setCustomProtein] = useState("");
  const [customCalories, setCustomCalories] = useState("");
  const [customMealSlot, setCustomMealSlot] = useState("צהריים");

  const proteinPlan = useMemo(() => getProteinRange(Number(weight), goal), [weight, goal]);
  const totalProtein = useMemo(() => meals.reduce((sum, item) => sum + item.protein * item.qty, 0), [meals]);
  const totalCalories = useMemo(() => meals.reduce((sum, item) => sum + (item.calories || 0) * item.qty, 0), [meals]);
  const progress = proteinPlan.target ? Math.min((totalProtein / proteinPlan.target) * 100, 100) : 0;
  const remaining = Math.max(proteinPlan.target - totalProtein, 0);
  const mealsPerDay = 4;
  const proteinPerMeal = proteinPlan.target ? Math.round(proteinPlan.target / mealsPerDay) : 0;

  const addSelectedFood = () => {
    const food = proteinDatabase.find((f) => f.name === selectedFood);
    if (!food) return;
    setMeals((prev) => [
      ...prev,
      { food: food.name, protein: food.protein, calories: food.calories, qty: Number(quantity) || 1, mealSlot },
    ]);
    setSelectedFood("");
    setQuantity(1);
  };

  const addCustomFood = () => {
    if (!customFood || !customProtein) return;
    setMeals((prev) => [
      ...prev,
      {
        food: customFood,
        protein: Number(customProtein),
        calories: Number(customCalories) || 0,
        qty: 1,
        mealSlot: customMealSlot,
      },
    ]);
    setCustomFood("");
    setCustomProtein("");
    setCustomCalories("");
  };

  const removeMeal = (index) => setMeals((prev) => prev.filter((_, i) => i !== index));
  const clearDay = () => setMeals([]);

  const groupedMeals = ["בוקר", "ביניים", "צהריים", "אחרי אימון", "ערב"].map((slot) => ({
    slot,
    items: meals
      .map((meal, idx) => ({ ...meal, originalIndex: idx }))
      .filter((meal) => meal.mealSlot === slot),
  }));

  return (
    <div className="app-shell" dir="rtl">
      <div className="container">
        <header className="hero">
          <h1>מחשבון חלבון יומי</h1>
          <p>חשב יעד חלבון יומי ועקוב אחרי מה שאכלת במהלך היום.</p>
        </header>

        <div className="grid top-grid">
          <Card title="הגדרות אישיות">
            <label className="field">
              <span>משקל גוף (ק״ג)</span>
              <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
            </label>

            <label className="field">
              <span>מטרה</span>
              <select value={goal} onChange={(e) => setGoal(e.target.value)}>
                <option value="maintain">שמירה על משקל</option>
                <option value="fat_loss">ירידה בשומן</option>
                <option value="muscle_gain">עלייה במסת שריר</option>
              </select>
            </label>
          </Card>

          <Card title="יעד החלבון שלך" wide>
            <div className="stats-grid">
              <StatBox label="מינימום" value={`${proteinPlan.min} גרם`} />
              <StatBox label="מקסימום" value={`${proteinPlan.max} גרם`} />
              <StatBox label="יעד מומלץ" value={`${proteinPlan.target} גרם`} />
              <StatBox label="לכל ארוחה" value={`${proteinPerMeal} גרם`} />
              <StatBox label="קלוריות היום" value={`${Math.round(totalCalories)}`} />
            </div>

            <div className="progress-wrap">
              <div className="progress-meta">
                <span>{Math.round(progress)}% מהיעד</span>
                <span>{Math.round(totalProtein)} / {proteinPlan.target} גרם</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
              <div className="muted">נשארו לך עוד {Math.round(remaining)} גרם להגיע ליעד היומי.</div>
            </div>
          </Card>
        </div>

        <div className="grid mid-grid">
          <Card title="הוסף מזון מהמאגר">
            <label className="field">
              <span>בחר מזון</span>
              <select value={selectedFood} onChange={(e) => setSelectedFood(e.target.value)}>
                <option value="">בחר פריט</option>
                {proteinDatabase.map((food) => (
                  <option key={food.name} value={food.name}>
                    {food.name} — {food.protein} גרם
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>כמות</span>
              <input type="number" min="1" step="0.5" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
            </label>

            <label className="field">
              <span>לאיזו ארוחה?</span>
              <select value={mealSlot} onChange={(e) => setMealSlot(e.target.value)}>
                <option value="בוקר">בוקר</option>
                <option value="ביניים">ביניים</option>
                <option value="צהריים">צהריים</option>
                <option value="אחרי אימון">אחרי אימון</option>
                <option value="ערב">ערב</option>
              </select>
            </label>

            <button className="primary-btn" onClick={addSelectedFood}>
              <Plus size={18} />
              הוסף לתפריט היומי
            </button>
          </Card>

          <Card title="הוסף מזון מותאם אישית">
            <label className="field">
              <span>שם המזון</span>
              <input value={customFood} onChange={(e) => setCustomFood(e.target.value)} placeholder="למשל: קערת מרק עוף" />
            </label>

            <label className="field">
              <span>כמות חלבון (גרם)</span>
              <input type="number" value={customProtein} onChange={(e) => setCustomProtein(e.target.value)} placeholder="למשל: 35" />
            </label>

            <label className="field">
              <span>קלוריות</span>
              <input type="number" value={customCalories} onChange={(e) => setCustomCalories(e.target.value)} placeholder="למשל: 280" />
            </label>

            <label className="field">
              <span>לאיזו ארוחה?</span>
              <select value={customMealSlot} onChange={(e) => setCustomMealSlot(e.target.value)}>
                <option value="בוקר">בוקר</option>
                <option value="ביניים">ביניים</option>
                <option value="צהריים">צהריים</option>
                <option value="אחרי אימון">אחרי אימון</option>
                <option value="ערב">ערב</option>
              </select>
            </label>

            <button className="primary-btn" onClick={addCustomFood}>
              <Plus size={18} />
              הוסף ידנית
            </button>
          </Card>
        </div>

        <Card title="התפריט היומי שלי">
          <div className="list-header">
            <button className="secondary-btn" onClick={clearDay}>נקה יום</button>
          </div>

          {meals.length === 0 ? (
            <div className="empty-state">עדיין לא הוספת מזונות להיום.</div>
          ) : (
            <div className="meal-groups">
              {groupedMeals.map(({ slot, items }) => (
                <div key={slot} className="meal-group">
                  <h3>{slot}</h3>
                  {items.length === 0 ? (
                    <div className="empty-slot">אין פריטים בארוחה זו</div>
                  ) : (
                    items.map((item, index) => {
                      const matched = proteinDatabase.find((f) => f.name === item.food);
                      const Icon = mealIcons[matched?.category || "מנות"] || Drumstick;
                      return (
                        <div key={`${item.food}-${slot}-${index}`} className="meal-item">
                          <div className="meal-right">
                            <div className="meal-icon">
                              <Icon size={18} />
                            </div>
                            <div>
                              <div className="meal-name">{item.food}</div>
                              <div className="meal-qty">כמות: {item.qty}</div>
                            </div>
                          </div>
                          <div className="meal-left">
                            <div className="protein-text">{(item.protein * item.qty).toFixed(1)} גרם</div>
                            <div className="meal-subtext">חלבון</div>
                            <div className="meal-subtext">{Math.round((item.calories || 0) * item.qty)} קלוריות</div>
                            <button className="icon-btn" onClick={() => removeMeal(item.originalIndex)} aria-label="מחק">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
