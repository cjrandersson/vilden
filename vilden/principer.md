# Vildens principer

1. Börja med signalflöde, dataflöde och körmiljö. Välj den enklaste lösning
   som bevarar uttrycket och går att prova.
2. Håll språkmodellen utanför den realtidskritiska DSP-loopen. En separat
   brygga ansvarar för parametrar, gränser och mjuka övergångar.
3. Validera åtgärdsdata med VildenActionSchema innan en brygga tar emot dem.
   Giltig form betyder inte att en åtgärd är tillåten. En verklig brygga
   behöver tillåtna mål, parametergränser och ett uttryckligt beslut om körning.
4. Kör aldrig kod från ett modell- eller källsvar som ett led i validering.
   Föreslagen kod granskas och testas separat.
5. Behåll sådant som gör verket levande när det är avsiktligt. Mät i den
   miljö som spelar roll: rätt ljudkort, blockstorlek eller bildkedja.
6. Journalen beskriver beslut och försök. Skilj planerat från verifierat,
   behåll historiken och lägg inte in hemligheter eller personuppgifter.
