# InsureTwin demo

HSBC-themed browser prototype for a 30-second contactless rPPG insurance scan.

## Run locally

```powershell
node server.js
```

Open:

```text
http://127.0.0.1:8000/
```

Use `localhost` or HTTPS for camera access. The prototype includes a no-camera demo path so judges can still complete the scan flow if camera permission is unavailable.

## What is implemented

- English HSBC-red InsureTwin landing experience
- Age, height and weight intake stored in browser local storage
- Camera permission flow with upright face oval
- Face-detection gate before the 30-second countdown starts
- Browser-side demo rPPG signal sampling from the video ROI
- Height-customized pure white low-poly body model
- Estimated biological age capped within 3 years of actual age
- Vitals, health score, report summary, discount and insurance recommendation
- Dashboard, How it works and Technology pages

## rPPG-Toolbox integration path

The frontend is ready for a backend endpoint such as:

```text
POST /api/rppg/analyze
```

Production flow:

```text
browser camera capture -> secure backend -> rPPG-Toolbox inference -> underwriting rules engine -> InsureTwin report
```

Recommended first backend milestone: accept a short face video clip, run an unsupervised rPPG-Toolbox method such as POS or CHROM, then return heart rate, signal quality and confidence to the frontend.
