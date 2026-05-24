```python src/main.py
# ... existing code ...

class Bartender:
    def __init__(self, name, specialty):
        self.name = name
        self.specialty = specialty

    def __str__(self):
        return f"{self.name} ({self.specialty})"

# ... existing code ...

class BartenderSelector:
    def __init__(self):
        self.bartenders = [
            Bartender("Don Julio Clasico", "Clasico"),
            Bartender("Maylén Molecular", "Molecular"),
            Bartender("Geoge Ahumado", "Ahumado"),
            Bartender("Luis César Tropical", "Tropical"),
            Bartender("Vicky Botánica", "Botánica"),
            Bartender("El italiano aperitivo", "Aperitivo"),
        ]

    def select_bartender(self, specialty):
        for bartender in self.bartenders:
            if bartender.specialty == specialty:
                return bartender
        return None

# ... existing code ...
```