# Brave Fitness Club website

A static, responsive HTML/CSS/JavaScript website. Open `index.html` directly, or serve this folder with any static file server.

The hero image is generated for this design and saved locally as WebP. Training and club photography uses lazy-loaded Unsplash image URLs. The enquiry form validates the name and phone number, then opens a prefilled WhatsApp message to the fictional business number from the brief.

## Local testing and launch checklist

```bash
python -m http.server 8000
```

Visit `http://localhost:8000/`. Check the mobile menu, all section links and enquiry form with both valid and invalid input. Confirm the WhatsApp destination and every proposed membership price, opening hour and facility claim before using the site for a real gym. The form opens a draft message only; confirmation requires a human reply. Google Fonts and Unsplash photography require internet access.
