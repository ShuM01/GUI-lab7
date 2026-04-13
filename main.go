package main

import (
	"encoding/json"
	"log"
	"net/http"
)

type Registration struct {
	EventDate     string `json:"eventDate"`
	Tickets       int    `json:"tickets"`
	TermsAccepted bool   `json:"termsAccepted"`
}

func registerHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	if r.Header.Get("X-API-Key") != "my-secret-key" {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	var reg Registration
	err := json.NewDecoder(r.Body).Decode(&reg)
	if err != nil {
		http.Error(w, "Invalid request", http.StatusBadRequest)
		return
	}

	if reg.EventDate == "" || reg.Tickets < 1 || reg.Tickets > 5 || !reg.TermsAccepted {
		http.Error(w, "Validation failed", http.StatusBadRequest)
		return
	}

	w.WriteHeader(http.StatusOK)
	w.Write([]byte("Registration successful"))
}

func main() {

	fs := http.FileServer(http.Dir("./statics"))
	http.Handle("/", fs)

	
	http.HandleFunc("/api/register", registerHandler)

	log.Println("Server running on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
