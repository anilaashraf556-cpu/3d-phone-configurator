# Accessibility & Performance Audit

## Project

**3D Phone Configurator**

Live site: https://3d-phone-configurator.vercel.app/


---

## 1. Lighthouse Mobile Audit

The website was tested using Chrome Lighthouse with the Mobile preset.

### Before Improvements

* Performance: **50**
* Accessibility: **100**

### After Improvements

* Performance: **84**
* Accessibility: **100**

### Improvement

Performance improved from **50 to 84**, an increase of **34 points**.

Accessibility remained at **100**.

### Final Performance Metrics

* First Contentful Paint (FCP): **1.4 s**
* Largest Contentful Paint (LCP): **1.4 s**
* Total Blocking Time (TBT): **640 ms**
* Cumulative Layout Shift (CLS): **0**
* Speed Index: **1.6 s**

The 3D scene was separated into a dynamically loaded component to reduce the initial JavaScript bundle.

---

## 2. WAVE Accessibility Audit

WAVE was used to check the deployed website.

### Results

* Errors: **0**
* Contrast Errors: **0**
* Alerts: **0**
* Features: **1**
* Structural Elements: **5**
* ARIA: **7**
* AIM Score: **10/10**

WAVE reported:

**"Congratulations! No errors were detected!"**

Therefore, no WAVE errors or contrast errors required fixing.

---

## 3. Keyboard-Only Testing

The primary configuration flow was tested using only the keyboard.

The following controls were tested:

* Phone color buttons
* Screen On/Off button
* Screen theme buttons
* Auto-rotation button

The controls were reachable using the **Tab** key and could be activated using **Enter**.

Visible keyboard focus was also checked.

### Result

**PASS — The primary configuration flow can be completed using the keyboard.**

---

## 4. Accessibility Improvements

The following accessibility improvements were implemented:

* Semantic HTML landmarks including `header`, `main`, and `aside`
* Accessible labels for color buttons using `aria-label`
* Native keyboard-focusable buttons
* Visible focus states
* Proper heading structure
* Accessible control labels
* `prefers-reduced-motion` support
* Static fallback when reduced motion is enabled
* Touch-friendly controls
* Sufficient color contrast

Final Lighthouse Accessibility score: **100/100**

---

## 5. Performance Improvements

The application uses React Three Fiber and Three.js for the 3D phone.

The 3D scene was separated into its own dynamically loaded component.

This reduced the initial application JavaScript bundle.

### Production Build

* Main application chunk: approximately **195 KB**
* 3D Phone Scene chunk: approximately **897 KB**
* Phone Scene transfer size: approximately **237 KB**

The final Lighthouse Performance score was **84**.

---

## 6. Final Audit Status

| Requirement                        | Status         |
| ---------------------------------- | -------------- |
| Lighthouse Mobile Performance ≥ 80 | **PASS — 84**  |
| Lighthouse Accessibility ≥ 90      | **PASS — 100** |
| WAVE Errors = 0                    | **PASS**       |
| WAVE Contrast Errors = 0           | **PASS**       |
| WAVE Alerts = 0                    | **PASS**       |
| Primary flow keyboard accessible   | **PASS**       |
| Reduced-motion support             | **PASS**       |
| Before/after results recorded      | **PASS**       |

---

## 7. Lighthouse Screenshots

### Before Improvements

![Lighthouse Before](./lighthouse-before.png)

### After Improvements

![Lighthouse After](./lighthouse-after.png)

---

## Conclusion

The 3D Phone Configurator was tested using Lighthouse, WAVE, and manual keyboard testing.

The final Lighthouse scores were **84 Performance** and **100 Accessibility**.

Performance improved by **34 points**, from 50 to 84.

WAVE reported **zero errors, zero contrast errors, and zero alerts**.

The primary configuration flow was also successfully tested using the keyboard.
