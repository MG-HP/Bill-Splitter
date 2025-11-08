// Pop Art Bill Splitter JavaScript

class BillSplitter {
    constructor() {
        this.participants = [];
        this.costs = [];
        this.eventData = {};
        this.currentTextIndex = 0;
        this.buttonTexts = [
            "Night out!",
            "Coffee time!",
            "Let's go!",
            "Party time!",
            "Road trip!",
            "Dinner date!",
            "Movie night!",
            "Game night!",
            "Beach day!",
            "Brunch squad!",
            "Happy hour!",
            "Concert fun!",
            "Pizza party!",
            "Karaoke!",
            "Bowling!",
            "Mini golf!",
            "Escape room!",
            "Food truck!",
            "Picnic day!",
            "Spa day!"
        ];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.populateYearDropdown();
        this.populateDayDropdown();
        this.startButtonTextAnimation();
    }

    setupEventListeners() {
        // Start event button
        document.getElementById('start-event-btn').addEventListener('click', () => {
            this.showEventSetup();
        });

        // Event form submission
        document.getElementById('event-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.createEvent();
        });

        // Add participant button
        document.getElementById('add-participant-btn').addEventListener('click', () => {
            this.showAddParticipantModal();
        });

        // Add cost button
        document.getElementById('add-cost-btn').addEventListener('click', () => {
            this.showAddCostModal();
        });

        // Checkout button
        document.getElementById('checkout-btn').addEventListener('click', () => {
            this.checkout();
        });

        // Send invite button
        document.getElementById('send-invite-btn').addEventListener('click', () => {
            this.sendInvite();
        });

        // Modal buttons
        document.getElementById('confirm-add-participant').addEventListener('click', () => {
            this.addParticipant();
        });

        document.getElementById('cancel-add-participant').addEventListener('click', () => {
            this.hideModal('add-participant-modal');
        });

        document.getElementById('confirm-add-cost').addEventListener('click', () => {
            this.addCost();
        });

        document.getElementById('cancel-add-cost').addEventListener('click', () => {
            this.hideModal('add-cost-modal');
        });

        // Month change listener for day dropdown
        document.getElementById('month').addEventListener('change', () => {
            this.populateDayDropdown();
        });

        document.getElementById('year').addEventListener('change', () => {
            this.populateDayDropdown();
        });
    }

    startButtonTextAnimation() {
        const buttonText = document.querySelector('.button-text');
        
        setInterval(() => {
            // Fade out
            buttonText.style.opacity = '0';
            
            setTimeout(() => {
                // Change text
                this.currentTextIndex = (this.currentTextIndex + 1) % this.buttonTexts.length;
                buttonText.textContent = this.buttonTexts[this.currentTextIndex];
                
                // Fade in
                buttonText.style.opacity = '1';
            }, 200);
        }, 1000);
    }

    populateYearDropdown() {
        const yearSelect = document.getElementById('year');
        const currentYear = new Date().getFullYear();
        
        for (let year = currentYear - 1; year <= currentYear + 5; year++) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            if (year === currentYear) {
                option.selected = true;
            }
            yearSelect.appendChild(option);
        }
    }

    populateDayDropdown() {
        const daySelect = document.getElementById('day');
        const monthSelect = document.getElementById('month');
        const yearSelect = document.getElementById('year');
        
        // Clear existing options
        daySelect.innerHTML = '<option value="">Day</option>';
        
        const month = parseInt(monthSelect.value);
        const year = parseInt(yearSelect.value);
        
        if (month && year) {
            const daysInMonth = new Date(year, month, 0).getDate();
            
            for (let day = 1; day <= daysInMonth; day++) {
                const option = document.createElement('option');
                option.value = day;
                option.textContent = day;
                daySelect.appendChild(option);
            }
        }
    }

    showEventSetup() {
        document.getElementById('start-screen').classList.add('hidden');
        document.getElementById('main-content').classList.remove('hidden');
    }

    createEvent() {
        const eventName = document.getElementById('event-name').value;
        const creatorName = document.getElementById('creator-name').value;
        const year = document.getElementById('year').value;
        const month = document.getElementById('month').value;
        const day = document.getElementById('day').value;
        const currency = document.getElementById('currency').value;

        this.eventData = {
            name: eventName,
            creator: creatorName,
            date: `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`,
            currency: currency,
            id: this.generateEventId()
        };

        // Add creator as first participant
        this.participants.push({
            id: this.generateParticipantId(),
            name: creatorName,
            isCreator: true
        });

        this.updateEventDisplay();
        this.updateParticipantsList();
        this.updateCostParticipantDropdown();

        // Hide event setup and show event interface
        document.getElementById('event-setup').classList.add('hidden');
        document.getElementById('event-interface').classList.remove('hidden');

        // Generate and display invite link
        this.generateInviteLink();
    }

    generateEventId() {
        return 'event_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    generateParticipantId() {
        return 'participant_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    generateCostId() {
        return 'cost_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    updateEventDisplay() {
        const dateObj = new Date(this.eventData.date);
        const formattedDate = dateObj.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        document.getElementById('event-title').textContent = this.eventData.name;
        document.getElementById('event-date-display').textContent = formattedDate;
        document.getElementById('event-currency-display').textContent = this.getCurrencySymbol(this.eventData.currency);
        document.getElementById('total-currency').textContent = this.getCurrencySymbol(this.eventData.currency);
    }

    getCurrencySymbol(currency) {
        const symbols = {
            'USD': '$',
            'EUR': '€',
            'GBP': '£',
            'JPY': '¥',
            'CAD': 'C$',
            'AUD': 'A$',
            'SEK': 'kr',
            'NOK': 'kr'
        };
        return symbols[currency] || currency;
    }

    updateParticipantsList() {
        const participantsList = document.getElementById('participants-list');
        participantsList.innerHTML = '';

        this.participants.forEach(participant => {
            const participantDiv = document.createElement('div');
            participantDiv.className = 'participant-item';
            participantDiv.textContent = participant.name + (participant.isCreator ? ' (Creator)' : '');
            participantsList.appendChild(participantDiv);
        });
    }

    updateCostParticipantDropdown() {
        const dropdown = document.getElementById('cost-participant');
        dropdown.innerHTML = '<option value="">Select participant</option>';

        this.participants.forEach(participant => {
            const option = document.createElement('option');
            option.value = participant.id;
            option.textContent = participant.name;
            dropdown.appendChild(option);
        });
    }

    showAddParticipantModal() {
        document.getElementById('new-participant-name').value = '';
        this.showModal('add-participant-modal');
    }

    showAddCostModal() {
        if (this.participants.length === 0) {
            alert('Please add participants first!');
            return;
        }

        document.getElementById('cost-amount').value = '';
        document.getElementById('cost-description').value = '';
        document.getElementById('cost-participant').value = '';
        this.showModal('add-cost-modal');
    }

    showModal(modalId) {
        document.getElementById(modalId).classList.remove('hidden');
    }

    hideModal(modalId) {
        document.getElementById(modalId).classList.add('hidden');
    }

    addParticipant() {
        const name = document.getElementById('new-participant-name').value.trim();
        
        if (!name) {
            alert('Please enter a participant name!');
            return;
        }

        // Check if participant already exists
        if (this.participants.some(p => p.name.toLowerCase() === name.toLowerCase())) {
            alert('Participant already exists!');
            return;
        }

        this.participants.push({
            id: this.generateParticipantId(),
            name: name,
            isCreator: false
        });

        this.updateParticipantsList();
        this.updateCostParticipantDropdown();
        this.hideModal('add-participant-modal');
    }

    addCost() {
        const participantId = document.getElementById('cost-participant').value;
        const amount = parseFloat(document.getElementById('cost-amount').value);
        const description = document.getElementById('cost-description').value.trim();

        if (!participantId) {
            alert('Please select who paid!');
            return;
        }

        if (!amount || amount <= 0) {
            alert('Please enter a valid amount!');
            return;
        }

        const participant = this.participants.find(p => p.id === participantId);
        
        const cost = {
            id: this.generateCostId(),
            participantId: participantId,
            participantName: participant.name,
            amount: amount,
            description: description || 'No description',
            timestamp: new Date().toISOString()
        };

        this.costs.push(cost);
        this.updateCostsList();
        this.updateTotal();
        this.hideModal('add-cost-modal');

        // Show checkout button after first cost
        if (this.costs.length === 1) {
            document.getElementById('checkout-btn').classList.remove('hidden');
        }
    }

    updateCostsList() {
        const costsItems = document.getElementById('costs-items');
        const costsList = document.getElementById('costs-list');
        
        // Show costs list if hidden
        if (costsList.classList.contains('hidden')) {
            costsList.classList.remove('hidden');
        }

        costsItems.innerHTML = '';

        this.costs.forEach(cost => {
            const costDiv = document.createElement('div');
            costDiv.className = 'cost-item';
            costDiv.innerHTML = `
                <span>${cost.participantName}</span>
                <span>${this.getCurrencySymbol(this.eventData.currency)}${cost.amount.toFixed(2)}</span>
                <span>${cost.description}</span>
            `;
            costsItems.appendChild(costDiv);
        });
    }

    updateTotal() {
        const total = this.costs.reduce((sum, cost) => sum + cost.amount, 0);
        document.getElementById('total-amount').textContent = total.toFixed(2);
    }

    generateInviteLink() {
        // In a real app, this would generate a proper shareable link
        const inviteLink = `${window.location.origin}${window.location.pathname}?event=${this.eventData.id}`;
        console.log('Invite link generated:', inviteLink);
        
        // Store event data in localStorage for demo purposes
        localStorage.setItem(`event_${this.eventData.id}`, JSON.stringify({
            eventData: this.eventData,
            participants: this.participants,
            costs: this.costs
        }));
    }

    sendInvite() {
        const email = document.getElementById('invite-email').value.trim();
        
        if (!email) {
            alert('Please enter an email address!');
            return;
        }

        if (!this.isValidEmail(email)) {
            alert('Please enter a valid email address!');
            return;
        }

        // In a real app, this would send an actual email
        const inviteLink = `${window.location.origin}${window.location.pathname}?event=${this.eventData.id}`;
        
        // Simulate sending email
        alert(`Invitation sent to ${email}!\n\nInvite link: ${inviteLink}\n\n(In a real app, this would be sent via email)`);
        
        document.getElementById('invite-email').value = '';
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    playCheckoutSound() {
        // Play audio file
        const audio = new Audio('checkout-sound.mp3');
        audio.volume = 0.5; // Set volume to 50%
        audio.play().catch(error => {
            console.log('Could not play sound:', error);
        });
    }

    checkout() {
        if (this.costs.length === 0) {
            alert('No costs to split!');
            return;
        }

        // Play checkout sound
        this.playCheckoutSound();

        // Calculate settlement
        const settlement = this.calculateSettlement();
        this.displaySettlement(settlement);

        // Hide checkout button and show Vegas message
        document.getElementById('checkout-btn').classList.add('hidden');
        
        // Show results section with Vegas message
        document.getElementById('results-section').classList.remove('hidden');
        
        // Add Vegas-style message after settlement results
        setTimeout(() => {
            const resultsDiv = document.getElementById('settlement-results');
            const vegasMessageDiv = document.createElement('div');
            vegasMessageDiv.className = 'vegas-message';
            vegasMessageDiv.innerHTML = `
                <div style="margin-top: 30px; padding: 20px; background: linear-gradient(45deg, #ff6b6b, #4ecdc4); border-radius: 15px; text-align: center; color: white; font-weight: bold; font-size: 18px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
                    🎰 What happens at ${this.eventData.name}, stays at ${this.eventData.name}. 🎰
                </div>
            `;
            resultsDiv.appendChild(vegasMessageDiv);
        }, 500);
    }

    calculateSettlement() {
        const totalAmount = this.costs.reduce((sum, cost) => sum + cost.amount, 0);
        const perPersonAmount = totalAmount / this.participants.length;

        // Calculate how much each person paid and owes
        const balances = {};
        
        // Initialize balances
        this.participants.forEach(participant => {
            balances[participant.id] = {
                name: participant.name,
                paid: 0,
                owes: perPersonAmount,
                balance: 0
            };
        });

        // Calculate what each person paid
        this.costs.forEach(cost => {
            balances[cost.participantId].paid += cost.amount;
        });

        // Calculate net balance (positive = owed money, negative = owes money)
        Object.keys(balances).forEach(participantId => {
            const participant = balances[participantId];
            participant.balance = participant.paid - participant.owes;
        });

        // Generate settlement transactions
        const transactions = [];
        const creditors = []; // People who are owed money
        const debtors = []; // People who owe money

        Object.keys(balances).forEach(participantId => {
            const participant = balances[participantId];
            if (participant.balance > 0.01) { // Owed money (with small tolerance for floating point)
                creditors.push({ id: participantId, ...participant });
            } else if (participant.balance < -0.01) { // Owes money
                debtors.push({ id: participantId, ...participant });
            }
        });

        // Create transactions to settle debts
        let creditorIndex = 0;
        let debtorIndex = 0;

        while (creditorIndex < creditors.length && debtorIndex < debtors.length) {
            const creditor = creditors[creditorIndex];
            const debtor = debtors[debtorIndex];

            const amountToTransfer = Math.min(creditor.balance, Math.abs(debtor.balance));

            if (amountToTransfer > 0.01) { // Only create transaction if amount is significant
                transactions.push({
                    from: debtor.name,
                    to: creditor.name,
                    amount: amountToTransfer
                });

                creditor.balance -= amountToTransfer;
                debtor.balance += amountToTransfer;
            }

            // Move to next creditor or debtor if current one is settled
            if (Math.abs(creditor.balance) < 0.01) {
                creditorIndex++;
            }
            if (Math.abs(debtor.balance) < 0.01) {
                debtorIndex++;
            }
        }

        return {
            totalAmount,
            perPersonAmount,
            balances,
            transactions
        };
    }

    displaySettlement(settlement) {
        const resultsDiv = document.getElementById('settlement-results');
        resultsDiv.innerHTML = '';

        // Display summary
        const summaryDiv = document.createElement('div');
        summaryDiv.className = 'settlement-item';
        summaryDiv.innerHTML = `
            <strong>Total Amount: ${this.getCurrencySymbol(this.eventData.currency)}${settlement.totalAmount.toFixed(2)}</strong><br>
            <strong>Per Person: ${this.getCurrencySymbol(this.eventData.currency)}${settlement.perPersonAmount.toFixed(2)}</strong>
        `;
        resultsDiv.appendChild(summaryDiv);

        // Display transactions
        if (settlement.transactions.length === 0) {
            const noTransactionsDiv = document.createElement('div');
            noTransactionsDiv.className = 'settlement-item';
            noTransactionsDiv.innerHTML = '<strong>🎉 Everyone is even! No money needs to be exchanged.</strong>';
            resultsDiv.appendChild(noTransactionsDiv);
        } else {
            settlement.transactions.forEach(transaction => {
                const transactionDiv = document.createElement('div');
                transactionDiv.className = 'settlement-item';
                transactionDiv.innerHTML = `
                    <strong>${transaction.from}</strong> should pay 
                    <strong>${this.getCurrencySymbol(this.eventData.currency)}${transaction.amount.toFixed(2)}</strong> 
                    to <strong>${transaction.to}</strong>
                `;
                resultsDiv.appendChild(transactionDiv);
            });
        }
    }

    // Method to load event from URL parameter (for invited participants)
    loadEventFromUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        const eventId = urlParams.get('event');
        
        if (eventId) {
            const savedEvent = localStorage.getItem(`event_${eventId}`);
            if (savedEvent) {
                const eventData = JSON.parse(savedEvent);
                
                // Load the event data
                this.eventData = eventData.eventData;
                this.participants = eventData.participants;
                this.costs = eventData.costs;

                // Show join interface for invited participants
                this.showJoinInterface();
            }
        }
    }

    showJoinInterface() {
        // This would show a simplified interface for invited participants
        // For now, we'll just show the main interface
        document.getElementById('start-screen').classList.add('hidden');
        document.getElementById('main-content').classList.remove('hidden');
        document.getElementById('event-setup').classList.add('hidden');
        document.getElementById('event-interface').classList.remove('hidden');

        this.updateEventDisplay();
        this.updateParticipantsList();
        this.updateCostParticipantDropdown();
        this.updateCostsList();
        this.updateTotal();

        if (this.costs.length > 0) {
            document.getElementById('checkout-btn').classList.remove('hidden');
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new BillSplitter();
    
    // Check if this is an invite link
    app.loadEventFromUrl();
});
