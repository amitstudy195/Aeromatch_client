# AeroMatch - Proprietary Matching Methodology

AeroMatch operates on the premise that traditional car shopping is broken. Technical car filtering is often overwhelming and fails to map to a buyer's actual lifestyle. This document outlines the scoring algorithms, culling parameters, and sentiment processing logic that power our **Contextual Matching Engine**.

---

## 🧮 The Matching Algorithm

Each car in the database starts with a **Base Score of 100**. The engine then applies modifiers across three dimensions: **Use Cases**, **Core Priorities**, and **Budget Alignment**, before subtracting penalties found in **User Sentiment**.

```
Final Score = Base (100) + UseCaseModifiers + PriorityModifiers + BudgetClassModifiers + SentimentModifiers
```

### 1. Use Case Alignment (Up to +40 Bonus / -55 Penalty)
Translates the buyer's everyday lifestyle requirements into passenger, cargo, and mechanical spec checks.

*   **Family Hauler**:
    *   `+25` Bonus if seating capacity $\ge 5$.
    *   `-35` Penalty if seating capacity $< 5$.
    *   `+15` Bonus if safety rating $\ge 4$.
    *   `-25` Penalty if safety rating $< 4$.
    *   `-20` Penalty if trunk space $< 15$ cu. ft.
*   **City Commute**:
    *   `+30` Bonus if mileage $\ge 30$ MPG.
    *   `+15` Bonus if mileage $\ge 25$ MPG.
    *   `-25` Penalty if mileage $< 22$ MPG.
    *   `+5` Bonus if trunk space is compact ($< 12$ cu. ft.).
*   **Long Road Trips**:
    *   `+15` Bonus if mileage $\ge 26$ MPG.
    *   `+10` Bonus if seating capacity $\ge 5$.
    *   `+20` Bonus if trunk space $\ge 25$ cu. ft.
    *   `-20` Penalty if trunk space $< 15$ cu. ft.
*   **Weekend Adventure**:
    *   `+30` Bonus if drivetrain is AWD or 4WD.
    *   `-20` Penalty if drivetrain is FWD or RWD.
    *   `+15` Bonus if trunk space $\ge 25$ cu. ft.

---

### 2. Dealbreaker Priority Scoring (Must-Have Priority)

Evaluates the buyer's absolute number one priority.

*   **Safety First**:
    *   `+ (Safety Rating * 15)` (Up to `+75` points).
    *   `-40` Penalty if safety rating is $\le 3$.
*   **Fuel Efficiency**:
    *   `+ (MPG * 1.2)` (e.g. `+67` points for hybrid).
    *   `-35` Penalty if mileage is $< 25$ MPG.
*   **Cargo Space**:
    *   `+ (Trunk Space * 1.5)` (e.g. `+130` points for large trunks).
    *   `-35` Penalty if trunk space is $< 18$ cu. ft.
*   **Lowest Overall Cost**:
    *   `+ (Savings Ratio * 40)` where Savings Ratio = $\frac{\text{Budget} - \text{Price}}{\text{Budget}}$.
    *   `-20` Penalty if price exceeds target budget.

---

### 3. Budget Segment Alignment
To prevent buyers with a high budget (e.g. $60,000) from being recommended cheap economy cars (like a $15,000 Chevrolet Spark) when their priority isn't low cost, we apply a price segment match:

*   **Class Match Bonus (+30)**: Applied if the car price is within the buyer's target price bracket:
    $$\text{Price} \in [0.75 \times \text{Budget}, 1.05 \times \text{Budget}]$$
*   **Class Mismatch Penalty (-40)**: Applied if the car price is way below their target bracket:
    $$\text{Price} < 0.65 \times \text{Budget}$$
*   **Budget Stretch Penalty (-15)**: Applied if the car price stretches above the target budget limit (but sits within the 10% allowed tolerance).

*Note: Budget class alignment is disabled if the user explicitly chooses "Lowest Overall Cost" as their must-have priority.*

---

### 4. Owner Review Sentiment Analysis (-15 per match)
We cross-check actual owner reviews against negative keywords matching their chosen dealbreaker. For each review matching a keyword, a `-15` penalty is subtracted:

*   **Safety**: `unsafe`, `unreliable`, `dangerous`, `hazard`, `recalled`, `broke down`, `faulty`, `flimsy`, `accident`.
*   **Fuel Efficiency**: `gas guzzler`, `thirsty`, `poor mileage`, `bad mpg`, `expensive to fuel`, `fuel hog`.
*   **Cargo Space**: `cramped`, `small trunk`, `tight`, `no room`, `limited space`, `cannot fit`.
*   **Lowest Overall Cost**: `expensive to maintain`, `overpriced`, `maintenance cost`, `high maintenance`, `pricey parts`, `costly`.

---

## 🚫 The Radical Culler Engine

The Radical Culler filters out candidate vehicles that fit the user's budget but fail their core safety or efficiency preferences. It highlights these excluded vehicles in the UI, explaining the trade-offs:

1.  **Safety First**: Culls any car with a safety rating $\le 3$.
2.  **Fuel Efficiency**: Culls any car with a mileage $< 25$ MPG.
3.  **Cargo Space**: Culls any car with a trunk space $< 18$ cu. ft.

This builds maximum trust by explicitly showing the user what was excluded and why.
