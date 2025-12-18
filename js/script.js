/**
         * ==================================================
         * SYSTÈME DE TOOLTIP INTERACTIF
         * ==================================================
         */
        const tooltip = document.getElementById('umlTooltip');
        
        /**
         * Afficher le tooltip avec animation
         * @param {MouseEvent} event - Événement de souris
         * @param {string} text - Texte à afficher
         */
        function showTooltip(event, text) {
            tooltip.textContent = text;
            tooltip.style.left = event.clientX + 'px';
            tooltip.style.top = (event.clientY - 60) + 'px';
            tooltip.classList.add('show');
        }
        
        /**
         * Masquer le tooltip
         */
        function hideTooltip() {
            tooltip.classList.remove('show');
        }
        
        /**
         * ==================================================
         * GÉNÉRATION DU DIAGRAMME DE CAS D'UTILISATION
         * ==================================================
         */
        function generateUseCaseDiagram() {
            const container = document.getElementById('usecaseDiagram');
            
            const svg = `
                <svg viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
                    <!-- Définitions pour les gradients et effets -->
                    <defs>
                        <linearGradient id="actorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style="stop-color:#2d1b4e;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#6c5ce7;stop-opacity:1" />
                        </linearGradient>
                        <linearGradient id="usecaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#fff;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#f8f9fa;stop-opacity:1" />
                        </linearGradient>
                        <filter id="shadow">
                            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-opacity="0.2"/>
                        </filter>
                    </defs>
                    
                    <!-- Frontière du système -->
                    <rect x="300" y="50" width="700" height="700" rx="20" 
                          fill="none" stroke="#2d1b4e" stroke-width="3" stroke-dasharray="10,5" opacity="0.3"/>
                    <text x="650" y="35" class="uml-title" text-anchor="middle" 
                          style="font-size: 20px; fill: #2d1b4e;">Système MD COLOR</text>
                    
                    <!-- ACTEUR 1 : Gérant du salon -->
                    <g class="uml-actor" data-tooltip="Gérant du salon : Utilisateur principal authentifié">
                        <!-- Icône stylisée de l'acteur -->
                        <circle cx="150" cy="200" r="25" fill="url(#actorGrad)" filter="url(#shadow)"/>
                        <circle cx="150" cy="200" r="15" fill="white"/>
                        <line x1="150" y1="225" x2="150" y2="270" stroke="url(#actorGrad)" stroke-width="4"/>
                        <line x1="150" y1="240" x2="120" y2="260" stroke="url(#actorGrad)" stroke-width="4"/>
                        <line x1="150" y1="240" x2="180" y2="260" stroke="url(#actorGrad)" stroke-width="4"/>
                        <line x1="150" y1="270" x2="120" y2="300" stroke="url(#actorGrad)" stroke-width="4"/>
                        <line x1="150" y1="270" x2="180" y2="300" stroke="url(#actorGrad)" stroke-width="4"/>
                        <text x="150" y="330" class="uml-text" text-anchor="middle" font-weight="bold">Gérant du salon</text>
                    </g>
                    
                    <!-- ACTEUR 2 : Système -->
                    <g class="uml-actor" data-tooltip="Système : Traitement automatisé des calculs et exports">
                        <rect x="1025" y="350" width="80" height="80" rx="15" fill="#4ecdc4" filter="url(#shadow)"/>
                        <text x="1065" y="395" class="uml-text" text-anchor="middle" font-size="40" fill="white">⚙️</text>
                        <text x="1065" y="455" class="uml-text" text-anchor="middle" font-weight="bold">Système</text>
                    </g>
                    
                    <!-- CAS D'USAGE 1 : S'authentifier -->
                    <g class="uml-usecase" data-tooltip="Connexion sécurisée avec identifiants">
                        <ellipse cx="450" cy="100" rx="100" ry="50" fill="url(#usecaseGrad)" 
                                 stroke="#2d1b4e" stroke-width="2" filter="url(#shadow)"/>
                        <text x="450" y="105" class="uml-text" text-anchor="middle" font-weight="600">S'authentifier</text>
                    </g>
                    <line x1="180" y1="200" x2="350" y2="110" class="uml-line"/>
                    
                    <!-- CAS D'USAGE 2 : Gérer les clients -->
                    <g class="uml-usecase" data-tooltip="CRUD complet : Créer, Lire, Modifier, Supprimer">
                        <ellipse cx="450" cy="200" rx="110" ry="50" fill="url(#usecaseGrad)" 
                                 stroke="#2d1b4e" stroke-width="2" filter="url(#shadow)"/>
                        <text x="450" y="205" class="uml-text" text-anchor="middle" font-weight="600">Gérer les clients</text>
                    </g>
                    <line x1="180" y1="220" x2="340" y2="200" class="uml-line"/>
                    
                    <!-- CAS D'USAGE 3 : Enregistrer une visite -->
                    <g class="uml-usecase" data-tooltip="Ajout d'une visite avec calcul de fidélité automatique">
                        <ellipse cx="450" cy="300" rx="120" ry="50" fill="url(#usecaseGrad)" 
                                 stroke="#2d1b4e" stroke-width="2" filter="url(#shadow)"/>
                        <text x="450" y="305" class="uml-text" text-anchor="middle" font-weight="600">Enregistrer une visite</text>
                    </g>
                    <line x1="180" y1="250" x2="330" y2="300" class="uml-line"/>
                    
                    <!-- CAS D'USAGE 4 : Gérer les promotions -->
                    <g class="uml-usecase" data-tooltip="Attribution et utilisation des réductions -50%">
                        <ellipse cx="450" cy="400" rx="130" ry="50" fill="url(#usecaseGrad)" 
                                 stroke="#2d1b4e" stroke-width="2" filter="url(#shadow)"/>
                        <text x="450" y="405" class="uml-text" text-anchor="middle" font-weight="600">Gérer les promotions</text>
                    </g>
                    <line x1="180" y1="280" x2="320" y2="400" class="uml-line"/>
                    
                    <!-- CAS D'USAGE 5 : Consulter statistiques -->
                    <g class="uml-usecase" data-tooltip="Tableau de bord avec KPIs et graphiques">
                        <ellipse cx="650" cy="200" rx="130" ry="50" fill="url(#usecaseGrad)" 
                                 stroke="#2d1b4e" stroke-width="2" filter="url(#shadow)"/>
                        <text x="650" y="205" class="uml-text" text-anchor="middle" font-weight="600">Consulter statistiques</text>
                    </g>
                    <line x1="180" y1="210" x2="520" y2="200" class="uml-line"/>
                    
                    <!-- CAS D'USAGE 6 : Exporter données -->
                    <g class="uml-usecase" data-tooltip="Export CSV et JSON avec backup complet">
                        <ellipse cx="650" cy="350" rx="110" ry="50" fill="url(#usecaseGrad)" 
                                 stroke="#2d1b4e" stroke-width="2" filter="url(#shadow)"/>
                        <text x="650" y="355" class="uml-text" text-anchor="middle" font-weight="600">Exporter données</text>
                    </g>
                    <line x1="180" y1="260" x2="540" y2="350" class="uml-line"/>
                    
                    <!-- CAS D'USAGE 7 : Importer sauvegarde -->
                    <g class="uml-usecase" data-tooltip="Restauration complète depuis fichier JSON">
                        <ellipse cx="650" cy="500" rx="130" ry="50" fill="url(#usecaseGrad)" 
                                 stroke="#2d1b4e" stroke-width="2" filter="url(#shadow)"/>
                        <text x="650" y="505" class="uml-text" text-anchor="middle" font-weight="600">Importer sauvegarde</text>
                    </g>
                    <line x1="180" y1="290" x2="520" y2="500" class="uml-line"/>
                    
                    <!-- CAS D'USAGE 8 : Calculer fidélité (Système) -->
                    <g class="uml-usecase" data-tooltip="Calcul automatique : Bronze/Argent/Or selon critères">
                        <ellipse cx="850" cy="300" rx="120" ry="50" fill="url(#usecaseGrad)" 
                                 stroke="#4ecdc4" stroke-width="2" filter="url(#shadow)"/>
                        <text x="850" y="305" class="uml-text" text-anchor="middle" font-weight="600">Calculer fidélité</text>
                    </g>
                    <line x1="1025" y1="370" x2="970" y2="310" class="uml-line" stroke="#4ecdc4"/>
                    
                    <!-- Relation include entre Enregistrer visite et Calculer fidélité -->
                    <line x1="570" y1="300" x2="730" y2="300" class="uml-line" stroke-dasharray="5,5"/>
                    <text x="650" y="290" class="uml-text" font-size="12" fill="#666">«include»</text>
                    <polygon points="730,295 720,300 730,305" class="uml-arrow"/>
                    
                    <!-- CAS D'USAGE 9 : Gérer météo -->
                    <g class="uml-usecase" data-tooltip="Affichage météo Fréjus via API OpenWeather">
                        <ellipse cx="450" cy="550" rx="110" ry="50" fill="url(#usecaseGrad)" 
                                 stroke="#2d1b4e" stroke-width="2" filter="url(#shadow)"/>
                        <text x="450" y="555" class="uml-text" text-anchor="middle" font-weight="600">Afficher météo</text>
                    </g>
                    <line x1="180" y1="300" x2="340" y2="550" class="uml-line"/>
                    
                    <!-- CAS D'USAGE 10 : Top clients -->
                    <g class="uml-usecase" data-tooltip="Classement des 5 meilleurs clients VIP">
                        <ellipse cx="650" cy="650" rx="110" ry="50" fill="url(#usecaseGrad)" 
                                 stroke="#2d1b4e" stroke-width="2" filter="url(#shadow)"/>
                        <text x="650" y="655" class="uml-text" text-anchor="middle" font-weight="600">Top 5 clients VIP</text>
                    </g>
                    <line x1="180" y1="300" x2="540" y2="650" class="uml-line"/>
                </svg>
            `;
            
            container.innerHTML = svg;
            addInteractivity(container);
        }
        
        /**
         * ==================================================
         * GÉNÉRATION DU DIAGRAMME DE CLASSES
         * ==================================================
         */
        function generateClassDiagram() {
            const container = document.getElementById('classDiagram');
            
            const svg = `
                <svg viewBox="0 0 1400 1000" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <filter id="shadow">
                            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-opacity="0.2"/>
                        </filter>
                        <linearGradient id="classHeader" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style="stop-color:#2d1b4e;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#1a1a2e;stop-opacity:1" />
                        </linearGradient>
                    </defs>
                    
                    <!-- CLASSE 1 : Database -->
                    <g class="uml-class" data-tooltip="Gestion de la connexion PDO et requêtes SQL">
                        <rect x="50" y="50" width="280" height="220" rx="12" class="uml-rect" filter="url(#shadow)"/>
                        <rect x="50" y="50" width="280" height="50" rx="12" fill="url(#classHeader)"/>
                        <text x="190" y="82" class="uml-title" text-anchor="middle" fill="white">Database</text>
                        <line x1="50" y1="100" x2="330" y2="100" stroke="#2d1b4e" stroke-width="2"/>
                        
                        <!-- Attributs -->
                        <text x="60" y="125" class="uml-text" font-family="JetBrains Mono, monospace">- host: string</text>
                        <text x="60" y="145" class="uml-text" font-family="JetBrains Mono, monospace">- db_name: string</text>
                        <text x="60" y="165" class="uml-text" font-family="JetBrains Mono, monospace">- username: string</text>
                        <text x="60" y="185" class="uml-text" font-family="JetBrains Mono, monospace">- password: string</text>
                        <text x="60" y="205" class="uml-text" font-family="JetBrains Mono, monospace">- pdo: PDO</text>
                        
                        <line x1="50" y1="215" x2="330" y2="215" stroke="#2d1b4e" stroke-width="1"/>
                        
                        <!-- Méthodes -->
                        <text x="60" y="235" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ connect(): void</text>
                        <text x="60" y="255" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ query(sql, params): PDOStatement</text>
                    </g>
                    
                    <!-- CLASSE 2 : Auth -->
                    <g class="uml-class" data-tooltip="Gestion de l'authentification et des sessions">
                        <rect x="400" y="50" width="280" height="240" rx="12" class="uml-rect" filter="url(#shadow)"/>
                        <rect x="400" y="50" width="280" height="50" rx="12" fill="url(#classHeader)"/>
                        <text x="540" y="82" class="uml-title" text-anchor="middle" fill="white">Auth</text>
                        <line x1="400" y1="100" x2="680" y2="100" stroke="#2d1b4e" stroke-width="2"/>
                        
                        <!-- Attributs -->
                        <text x="410" y="125" class="uml-text" font-family="JetBrains Mono, monospace">- db: Database</text>
                        
                        <line x1="400" y1="135" x2="680" y2="135" stroke="#2d1b4e" stroke-width="1"/>
                        
                        <!-- Méthodes -->
                        <text x="410" y="155" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ login(username, password): array</text>
                        <text x="410" y="175" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ logout(): array</text>
                        <text x="410" y="195" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ isLoggedIn(): bool</text>
                        <text x="410" y="215" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ checkSession(): bool</text>
                        <text x="410" y="235" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ requireAuth(): void</text>
                        <text x="410" y="255" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ getUser(): array</text>
                        <text x="410" y="275" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ resetAccess(): array</text>
                    </g>
                    
                    <!-- CLASSE 3 : ClientManager -->
                    <g class="uml-class" data-tooltip="Gestionnaire principal de la logique métier clients">
                        <rect x="750" y="50" width="300" height="320" rx="12" class="uml-rect" filter="url(#shadow)"/>
                        <rect x="750" y="50" width="300" height="50" rx="12" fill="url(#classHeader)"/>
                        <text x="900" y="82" class="uml-title" text-anchor="middle" fill="white">ClientManager</text>
                        <line x1="750" y1="100" x2="1050" y2="100" stroke="#2d1b4e" stroke-width="2"/>
                        
                        <!-- Attributs -->
                        <text x="760" y="125" class="uml-text" font-family="JetBrains Mono, monospace">- db: Database</text>
                        
                        <line x1="750" y1="135" x2="1050" y2="135" stroke="#2d1b4e" stroke-width="1"/>
                        
                        <!-- Méthodes -->
                        <text x="760" y="155" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ getAllClients(): array</text>
                        <text x="760" y="175" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ getClientById(id): array</text>
                        <text x="760" y="195" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ addClient(data): array</text>
                        <text x="760" y="215" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ updateClient(id, data): array</text>
                        <text x="760" y="235" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ deleteClient(id): array</text>
                        <text x="760" y="255" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ getLoyaltyLevel(visits, spent): array</text>
                        <text x="760" y="275" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ getLoyaltyPercentage(v, s): float</text>
                        <text x="760" y="295" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ getClientVisitsHistory(id): array</text>
                        <text x="760" y="315" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ getClientPrestations(id): array</text>
                        <text x="760" y="335" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ getTopClients(): array</text>
                        <text x="760" y="355" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ getStats(): array</text>
                    </g>
                    
                    <!-- CLASSE 4 : Client (Entity) -->
                    <g class="uml-class" data-tooltip="Entité représentant un client du salon">
                        <rect x="50" y="400" width="280" height="280" rx="12" class="uml-rect" filter="url(#shadow)"/>
                        <rect x="50" y="400" width="280" height="50" rx="12" fill="url(#classHeader)"/>
                        <text x="190" y="432" class="uml-title" text-anchor="middle" fill="white">Client</text>
                        <line x1="50" y1="450" x2="330" y2="450" stroke="#2d1b4e" stroke-width="2"/>
                        
                        <!-- Attributs -->
                        <text x="60" y="475" class="uml-text" font-family="JetBrains Mono, monospace">+ id: int</text>
                        <text x="60" y="495" class="uml-text" font-family="JetBrains Mono, monospace">+ prenom: string</text>
                        <text x="60" y="515" class="uml-text" font-family="JetBrains Mono, monospace">+ nom: string</text>
                        <text x="60" y="535" class="uml-text" font-family="JetBrains Mono, monospace">+ email: string</text>
                        <text x="60" y="555" class="uml-text" font-family="JetBrains Mono, monospace">+ phone: string</text>
                        <text x="60" y="575" class="uml-text" font-family="JetBrains Mono, monospace">+ visits: int</text>
                        <text x="60" y="595" class="uml-text" font-family="JetBrains Mono, monospace">+ spent: decimal</text>
                        <text x="60" y="615" class="uml-text" font-family="JetBrains Mono, monospace">+ promo_total: int</text>
                        <text x="60" y="635" class="uml-text" font-family="JetBrains Mono, monospace">+ promo_used: int</text>
                        <text x="60" y="655" class="uml-text" font-family="JetBrains Mono, monospace">+ date_created: datetime</text>
                        <text x="60" y="675" class="uml-text" font-family="JetBrains Mono, monospace">+ date_updated: datetime</text>
                    </g>
                    
                    <!-- CLASSE 5 : ClientVisit (Entity) -->
                    <g class="uml-class" data-tooltip="Historique détaillé des visites client">
                        <rect x="400" y="400" width="280" height="200" rx="12" class="uml-rect" filter="url(#shadow)"/>
                        <rect x="400" y="400" width="280" height="50" rx="12" fill="url(#classHeader)"/>
                        <text x="540" y="432" class="uml-title" text-anchor="middle" fill="white">ClientVisit</text>
                        <line x1="400" y1="450" x2="680" y2="450" stroke="#2d1b4e" stroke-width="2"/>
                        
                        <!-- Attributs -->
                        <text x="410" y="475" class="uml-text" font-family="JetBrains Mono, monospace">+ id: int</text>
                        <text x="410" y="495" class="uml-text" font-family="JetBrains Mono, monospace">+ client_id: int</text>
                        <text x="410" y="515" class="uml-text" font-family="JetBrains Mono, monospace">+ amount: decimal</text>
                        <text x="410" y="535" class="uml-text" font-family="JetBrains Mono, monospace">+ description: string</text>
                        <text x="410" y="555" class="uml-text" font-family="JetBrains Mono, monospace">+ visit_date: datetime</text>
                        
                        <line x1="400" y1="565" x2="680" y2="565" stroke="#2d1b4e" stroke-width="1"/>
                        
                        <!-- Méthodes -->
                        <text x="410" y="585" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ save(): bool</text>
                    </g>
                    
                    <!-- CLASSE 6 : Prestation (Entity) -->
                    <g class="uml-class" data-tooltip="Prestations réalisées (coupe, couleur, etc.)">
                        <rect x="750" y="450" width="280" height="220" rx="12" class="uml-rect" filter="url(#shadow)"/>
                        <rect x="750" y="450" width="280" height="50" rx="12" fill="url(#classHeader)"/>
                        <text x="890" y="482" class="uml-title" text-anchor="middle" fill="white">Prestation</text>
                        <line x1="750" y1="500" x2="1030" y2="500" stroke="#2d1b4e" stroke-width="2"/>
                        
                        <!-- Attributs -->
                        <text x="760" y="525" class="uml-text" font-family="JetBrains Mono, monospace">+ id: int</text>
                        <text x="760" y="545" class="uml-text" font-family="JetBrains Mono, monospace">+ client_id: int</text>
                        <text x="760" y="565" class="uml-text" font-family="JetBrains Mono, monospace">+ date_prestation: datetime</text>
                        <text x="760" y="585" class="uml-text" font-family="JetBrains Mono, monospace">+ montant: decimal</text>
                        <text x="760" y="605" class="uml-text" font-family="JetBrains Mono, monospace">+ description: string</text>
                        <text x="760" y="625" class="uml-text" font-family="JetBrains Mono, monospace">+ type_prestation: enum</text>
                        
                        <line x1="750" y1="635" x2="1030" y2="635" stroke="#2d1b4e" stroke-width="1"/>
                        
                        <!-- Méthodes -->
                        <text x="760" y="655" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ save(): bool</text>
                    </g>
                    
                    <!-- CLASSE 7 : PromoUsage (Entity) -->
                    <g class="uml-class" data-tooltip="Suivi de l'utilisation des promotions">
                        <rect x="1100" y="450" width="280" height="180" rx="12" class="uml-rect" filter="url(#shadow)"/>
                        <rect x="1100" y="450" width="280" height="50" rx="12" fill="url(#classHeader)"/>
                        <text x="1240" y="482" class="uml-title" text-anchor="middle" fill="white">PromoUsage</text>
                        <line x1="1100" y1="500" x2="1380" y2="500" stroke="#2d1b4e" stroke-width="2"/>
                        
                        <!-- Attributs -->
                        <text x="1110" y="525" class="uml-text" font-family="JetBrains Mono, monospace">+ id: int</text>
                        <text x="1110" y="545" class="uml-text" font-family="JetBrains Mono, monospace">+ client_id: int</text>
                        <text x="1110" y="565" class="uml-text" font-family="JetBrains Mono, monospace">+ amount_saved: decimal</text>
                        <text x="1110" y="585" class="uml-text" font-family="JetBrains Mono, monospace">+ used_date: datetime</text>
                        
                        <line x1="1100" y1="595" x2="1380" y2="595" stroke="#2d1b4e" stroke-width="1"/>
                        
                        <!-- Méthodes -->
                        <text x="1110" y="615" class="uml-text" font-family="JetBrains Mono, monospace" fill="#4ecdc4">+ save(): bool</text>
                    </g>
                    
                    <!-- RELATIONS -->
                    
                    <!-- Database -> Auth -->
                    <line x1="330" y1="150" x2="400" y2="150" class="uml-line" marker-end="url(#arrowhead)"/>
                    <text x="365" y="145" class="uml-text" font-size="12" fill="#666">uses</text>
                    
                    <!-- Database -> ClientManager -->
                    <line x1="330" y1="100" x2="750" y2="100" class="uml-line" marker-end="url(#arrowhead)"/>
                    <text x="540" y="95" class="uml-text" font-size="12" fill="#666">uses</text>
                    
                    <!-- ClientManager -> Client (composition) -->
                    <line x1="750" y1="300" x2="330" y2="450" class="uml-line" stroke-width="3"/>
                    <circle cx="750" cy="300" r="8" fill="#2d1b4e"/>
                    <text x="540" y="375" class="uml-text" font-size="12" fill="#666">manages *</text>
                    
                    <!-- Client -> ClientVisit (composition 1-*) -->
                    <line x1="330" y1="540" x2="400" y2="500" class="uml-line" stroke-width="3"/>
                    <circle cx="330" cy="540" r="8" fill="#2d1b4e"/>
                    <text x="350" y="515" class="uml-text" font-size="12" fill="#666">1..*</text>
                    
                    <!-- Client -> Prestation (composition 1-*) -->
                    <line x1="330" y1="550" x2="750" y2="550" class="uml-line" stroke-width="3"/>
                    <circle cx="330" cy="550" r="8" fill="#2d1b4e"/>
                    <text x="540" y="545" class="uml-text" font-size="12" fill="#666">1..*</text>
                    
                    <!-- Client -> PromoUsage (composition 1-*) -->
                    <line x1="330" y1="560" x2="1100" y2="540" class="uml-line" stroke-width="3"/>
                    <circle cx="330" cy="560" r="8" fill="#2d1b4e"/>
                    <text x="715" y="545" class="uml-text" font-size="12" fill="#666">0..*</text>
                    
                    <!-- Définition de la flèche -->
                    <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                            <polygon points="0 0, 10 3, 0 6" fill="#2d1b4e"/>
                        </marker>
                    </defs>
                    
                    <!-- Note explicative -->
                    <g class="uml-note">
                        <rect x="50" y="750" width="350" height="120" rx="12" fill="#fff9e6" 
                              stroke="#d4af37" stroke-width="2" filter="url(#shadow)"/>
                        <text x="70" y="780" class="uml-text" font-weight="bold" fill="#2d1b4e">📝 Architecture MVC</text>
                        <text x="70" y="810" class="uml-text" font-size="12">- Database : Couche d'accès aux données (PDO)</text>
                        <text x="70" y="830" class="uml-text" font-size="12">- Auth : Sécurité et sessions</text>
                        <text x="70" y="850" class="uml-text" font-size="12">- ClientManager : Logique métier principale</text>
                    </g>
                </svg>
            `;
            
            container.innerHTML = svg;
            addInteractivity(container);
        }
        
        /**
         * ==================================================
         * GÉNÉRATION DU DIAGRAMME DE SÉQUENCE
         * ==================================================
         */
        function generateSequenceDiagram() {
            const container = document.getElementById('sequenceDiagram');
            
            const svg = `
                <svg viewBox="0 0 1400 1100" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <filter id="shadow">
                            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-opacity="0.2"/>
                        </filter>
                        <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                            <polygon points="0 0, 10 3, 0 6" fill="#2d1b4e"/>
                        </marker>
                        <marker id="arrowReturn" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                            <polygon points="0 0, 10 3, 0 6" fill="#4ecdc4"/>
                        </marker>
                    </defs>
                    
                    <!-- Titre du scénario -->
                    <text x="700" y="30" class="uml-title" text-anchor="middle" 
                          style="font-size: 24px; fill: #2d1b4e;">Scénario : Enregistrement d'une Visite Client</text>
                    
                    <!-- OBJET 1 : Gérant -->
                    <g class="uml-object" data-tooltip="Gérant du salon effectuant l'action">
                        <rect x="50" y="70" width="150" height="60" rx="12" fill="#2d1b4e" filter="url(#shadow)"/>
                        <text x="125" y="105" class="uml-title" text-anchor="middle" fill="white">Gérant</text>
                    </g>
                    <line x1="125" y1="130" x2="125" y2="1050" stroke="#2d1b4e" stroke-width="2" stroke-dasharray="5,5"/>
                    
                    <!-- OBJET 2 : Interface Web -->
                    <g class="uml-object" data-tooltip="Interface utilisateur (HTML/JS)">
                        <rect x="300" y="70" width="150" height="60" rx="12" fill="#6c5ce7" filter="url(#shadow)"/>
                        <text x="375" y="105" class="uml-title" text-anchor="middle" fill="white">Interface Web</text>
                    </g>
                    <line x1="375" y1="130" x2="375" y2="1050" stroke="#6c5ce7" stroke-width="2" stroke-dasharray="5,5"/>
                    
                    <!-- OBJET 3 : API clients.php -->
                    <g class="uml-object" data-tooltip="API REST de gestion clients">
                        <rect x="550" y="70" width="150" height="60" rx="12" fill="#4ecdc4" filter="url(#shadow)"/>
                        <text x="625" y="105" class="uml-title" text-anchor="middle" fill="white">API clients.php</text>
                    </g>
                    <line x1="625" y1="130" x2="625" y2="1050" stroke="#4ecdc4" stroke-width="2" stroke-dasharray="5,5"/>
                    
                    <!-- OBJET 4 : ClientManager -->
                    <g class="uml-object" data-tooltip="Logique métier de gestion clients">
                        <rect x="800" y="70" width="180" height="60" rx="12" fill="#d4af37" filter="url(#shadow)"/>
                        <text x="890" y="105" class="uml-title" text-anchor="middle" fill="white">ClientManager</text>
                    </g>
                    <line x1="890" y1="130" x2="890" y2="1050" stroke="#d4af37" stroke-width="2" stroke-dasharray="5,5"/>
                    
                    <!-- OBJET 5 : Database -->
                    <g class="uml-object" data-tooltip="Base de données MySQL">
                        <rect x="1100" y="70" width="150" height="60" rx="12" fill="#ff6b9d" filter="url(#shadow)"/>
                        <text x="1175" y="105" class="uml-title" text-anchor="middle" fill="white">Database</text>
                    </g>
                    <line x1="1175" y1="130" x2="1175" y2="1050" stroke="#ff6b9d" stroke-width="2" stroke-dasharray="5,5"/>
                    
                    <!-- SÉQUENCE D'INTERACTIONS -->
                    
                    <!-- 1. Gérant -> Interface : Saisie des données -->
                    <line x1="125" y1="180" x2="375" y2="180" stroke="#2d1b4e" stroke-width="2" marker-end="url(#arrow)"/>
                    <rect x="115" y="160" width="270" height="40" rx="8" fill="white" filter="url(#shadow)"/>
                    <text x="250" y="185" class="uml-text" text-anchor="middle" font-size="13">1. Saisie visite (montant, description)</text>
                    
                    <!-- Activation Interface -->
                    <rect x="365" y="180" width="20" height="150" fill="#6c5ce7" opacity="0.3"/>
                    
                    <!-- 2. Interface -> API : POST /api/clients.php -->
                    <line x1="375" y1="230" x2="625" y2="230" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrow)"/>
                    <rect x="400" y="210" width="200" height="40" rx="8" fill="white" filter="url(#shadow)"/>
                    <text x="500" y="235" class="uml-text" text-anchor="middle" font-size="13">2. POST add_visit</text>
                    
                    <!-- Activation API -->
                    <rect x="615" y="230" width="20" height="500" fill="#4ecdc4" opacity="0.3"/>
                    
                    <!-- 3. API -> ClientManager : addVisit() -->
                    <line x1="625" y1="280" x2="890" y2="280" stroke="#4ecdc4" stroke-width="2" marker-end="url(#arrow)"/>
                    <rect x="700" y="260" width="150" height="40" rx="8" fill="white" filter="url(#shadow)"/>
                    <text x="775" y="285" class="uml-text" text-anchor="middle" font-size="13">3. addVisit(data)</text>
                    
                    <!-- Activation ClientManager -->
                    <rect x="880" y="280" width="20" height="380" fill="#d4af37" opacity="0.3"/>
                    
                    <!-- 4. ClientManager -> Database : INSERT client_visits -->
                    <line x1="890" y1="330" x2="1175" y2="330" stroke="#d4af37" stroke-width="2" marker-end="url(#arrow)"/>
                    <rect x="950" y="310" width="190" height="40" rx="8" fill="white" filter="url(#shadow)"/>
                    <text x="1045" y="335" class="uml-text" text-anchor="middle" font-size="13">4. INSERT client_visits</text>
                    
                    <!-- Activation Database -->
                    <rect x="1165" y="330" width="20" height="50" fill="#ff6b9d" opacity="0.3"/>
                    
                    <!-- 5. Database -> ClientManager : Confirmation -->
                    <line x1="1175" y1="380" x2="890" y2="380" stroke="#4ecdc4" stroke-width="2" 
                          stroke-dasharray="5,5" marker-end="url(#arrowReturn)"/>
                    <text x="1030" y="375" class="uml-text" text-anchor="middle" font-size="12" fill="#4ecdc4">5. ID visite</text>
                    
                    <!-- 6. ClientManager -> Database : UPDATE clients (visits++) -->
                    <line x1="890" y1="430" x2="1175" y2="430" stroke="#d4af37" stroke-width="2" marker-end="url(#arrow)"/>
                    <rect x="950" y="410" width="190" height="40" rx="8" fill="white" filter="url(#shadow)"/>
                    <text x="1045" y="435" class="uml-text" text-anchor="middle" font-size="13">6. UPDATE visits++</text>
                    
                    <rect x="1165" y="430" width="20" height="50" fill="#ff6b9d" opacity="0.3"/>
                    
                    <!-- 7. Database -> ClientManager : Confirmation -->
                    <line x1="1175" y1="480" x2="890" y2="480" stroke="#4ecdc4" stroke-width="2" 
                          stroke-dasharray="5,5" marker-end="url(#arrowReturn)"/>
                    <text x="1030" y="475" class="uml-text" text-anchor="middle" font-size="12" fill="#4ecdc4">7. OK</text>
                    
                    <!-- 8. ClientManager : Calcul fidélité (interne) -->
                    <rect x="810" y="520" width="250" height="60" rx="12" fill="#fff9e6" 
                          stroke="#d4af37" stroke-width="2" filter="url(#shadow)"/>
                    <text x="935" y="545" class="uml-text" text-anchor="middle" font-weight="bold" font-size="13">8. Calcul niveau fidélité</text>
                    <text x="935" y="565" class="uml-text" text-anchor="middle" font-size="12">(Bronze/Argent/Or)</text>
                    
                    <!-- 9. ClientManager -> Database : SELECT pour vérifier promos -->
                    <line x1="890" y1="620" x2="1175" y2="620" stroke="#d4af37" stroke-width="2" marker-end="url(#arrow)"/>
                    <rect x="950" y="600" width="190" height="40" rx="8" fill="white" filter="url(#shadow)"/>
                    <text x="1045" y="625" class="uml-text" text-anchor="middle" font-size="13">9. SELECT promo_total</text>
                    
                    <rect x="1165" y="620" width="20" height="50" fill="#ff6b9d" opacity="0.3"/>
                    
                    <!-- 10. Database -> ClientManager : Nombre promos -->
                    <line x1="1175" y1="670" x2="890" y2="670" stroke="#4ecdc4" stroke-width="2" 
                          stroke-dasharray="5,5" marker-end="url(#arrowReturn)"/>
                    <text x="1030" y="665" class="uml-text" text-anchor="middle" font-size="12" fill="#4ecdc4">10. promo_total</text>
                    
                    <!-- Décision : Attribution promo si conditions remplies -->
                    <path d="M 820,710 L 890,740 L 960,710 L 890,680 Z" 
                          fill="#fff9e6" stroke="#d4af37" stroke-width="2" filter="url(#shadow)"/>
                    <text x="890" y="720" class="uml-text" text-anchor="middle" font-size="11" font-weight="bold">Conditions</text>
                    <text x="890" y="735" class="uml-text" text-anchor="middle" font-size="11" font-weight="bold">promo OK?</text>
                    
                    <!-- Branche OUI : Attribution promo -->
                    <line x1="960" y1="710" x2="1000" y2="710" stroke="#d4af37" stroke-width="2"/>
                    <text x="970" y="705" class="uml-text" font-size="11" fill="#4ecdc4">OUI</text>
                    
                    <!-- 11. ClientManager -> Database : UPDATE promo_total++ -->
                    <line x1="890" y1="780" x2="1175" y2="780" stroke="#d4af37" stroke-width="2" marker-end="url(#arrow)"/>
                    <rect x="950" y="760" width="190" height="40" rx="8" fill="white" filter="url(#shadow)"/>
                    <text x="1045" y="785" class="uml-text" text-anchor="middle" font-size="13">11. UPDATE promo_total++</text>
                    
                    <rect x="1165" y="780" width="20" height="50" fill="#ff6b9d" opacity="0.3"/>
                    
                    <!-- 12. Database -> ClientManager : Confirmation -->
                    <line x1="1175" y1="830" x2="890" y2="830" stroke="#4ecdc4" stroke-width="2" 
                          stroke-dasharray="5,5" marker-end="url(#arrowReturn)"/>
                    <text x="1030" y="825" class="uml-text" text-anchor="middle" font-size="12" fill="#4ecdc4">12. OK</text>
                    
                    <!-- 13. ClientManager -> API : Résultat avec nouveau niveau -->
                    <line x1="890" y1="880" x2="625" y2="880" stroke="#d4af37" stroke-width="2" 
                          stroke-dasharray="5,5" marker-end="url(#arrowReturn)"/>
                    <rect x="670" y="860" width="200" height="40" rx="8" fill="white" filter="url(#shadow)"/>
                    <text x="770" y="885" class="uml-text" text-anchor="middle" font-size="13">13. success + loyalty_level</text>
                    
                    <!-- 14. API -> Interface : Réponse JSON -->
                    <line x1="625" y1="930" x2="375" y2="930" stroke="#4ecdc4" stroke-width="2" 
                          stroke-dasharray="5,5" marker-end="url(#arrowReturn)"/>
                    <rect x="400" y="910" width="200" height="40" rx="8" fill="white" filter="url(#shadow)"/>
                    <text x="500" y="935" class="uml-text" text-anchor="middle" font-size="13">14. JSON response</text>
                    
                    <!-- 15. Interface -> Gérant : Affichage confirmation -->
                    <line x1="375" y1="980" x2="125" y2="980" stroke="#6c5ce7" stroke-width="2" 
                          stroke-dasharray="5,5" marker-end="url(#arrowReturn)"/>
                    <rect x="150" y="960" width="210" height="40" rx="8" fill="white" filter="url(#shadow)"/>
                    <text x="255" y="985" class="uml-text" text-anchor="middle" font-size="13">15. ✅ Visite enregistrée</text>
                    
                    <!-- Note explicative -->
                    <g class="uml-note">
                        <rect x="50" y="1020" width="400" height="70" rx="12" fill="#fff9e6" 
                              stroke="#d4af37" stroke-width="2" filter="url(#shadow)"/>
                        <text x="70" y="1045" class="uml-text" font-weight="bold" fill="#2d1b4e">🎯 Logique métier automatique :</text>
                        <text x="70" y="1065" class="uml-text" font-size="12">- Chaque 5 visites → Promo -50% attribuée automatiquement</text>
                        <text x="70" y="1080" class="uml-text" font-size="12">- Niveau fidélité recalculé instantanément (Bronze/Argent/Or)</text>
                    </g>
                </svg>
            `;
            
            container.innerHTML = svg;
            addInteractivity(container);
        }
        
        /**
         * ==================================================
         * AJOUT D'INTERACTIVITÉ AUX ÉLÉMENTS SVG
         * ==================================================
         */
        function addInteractivity(container) {
            const interactiveElements = container.querySelectorAll('[data-tooltip]');
            
            interactiveElements.forEach(element => {
                element.addEventListener('mouseenter', (e) => {
                    const tooltipText = element.getAttribute('data-tooltip');
                    showTooltip(e, tooltipText);
                });
                
                element.addEventListener('mousemove', (e) => {
                    tooltip.style.left = e.clientX + 'px';
                    tooltip.style.top = (e.clientY - 60) + 'px';
                });
                
                element.addEventListener('mouseleave', () => {
                    hideTooltip();
                });
            });
        }
        
        /**
         * ==================================================
         * INITIALISATION AU CHARGEMENT
         * ==================================================
         */
        document.addEventListener('DOMContentLoaded', () => {
            // Générer tous les diagrammes
            generateUseCaseDiagram();
            generateClassDiagram();
            generateSequenceDiagram();
            
            // Animation des cartes au changement d'onglet
            const tabs = document.querySelectorAll('[data-bs-toggle="pill"]');
            tabs.forEach(tab => {
                tab.addEventListener('shown.bs.tab', (event) => {
                    const targetPane = document.querySelector(event.target.getAttribute('data-bs-target'));
                    const card = targetPane.querySelector('.diagram-card');
                    if (card) {
                        card.style.animation = 'none';
                        setTimeout(() => {
                            card.style.animation = 'fadeInUp 0.8s ease-out forwards';
                        }, 10);
                    }
                });
            });
            
            // Effet de scroll smooth
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            });
            
            console.log('📐 Diagrammes UML MD COLOR initialisés avec succès!');
        });

        /**
         * ==================================================
         * BOUTON RETOUR HAUT DE PAGE AVEC SONS
         * ==================================================
         */
        
        // Références
        const backToTopBtn = document.getElementById('backToTop');
        let isScrolling = false;
        
        /**
         * Créer un contexte audio pour les sons synthétiques
         */
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        /**
         * Générer un son de lancement (fusée qui décolle)
         * Son ascendant avec effet de propulsion
         */
        function playLaunchSound() {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            const filter = audioContext.createBiquadFilter();
            
            // Configuration du filtre pour un son plus riche
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(800, audioContext.currentTime);
            filter.frequency.exponentialRampToValueAtTime(2000, audioContext.currentTime + 0.3);
            
            // Oscillateur principal (son de fusée)
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(100, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.5);
            
            // Enveloppe de volume (crescendo puis decrescendo)
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.6);
            
            // Connexions
            oscillator.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            // Jouer
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.6);
            
            // Ajouter un deuxième oscillateur pour l'effet "propulsion"
            const osc2 = audioContext.createOscillator();
            const gain2 = audioContext.createGain();
            
            osc2.type = 'square';
            osc2.frequency.setValueAtTime(50, audioContext.currentTime);
            osc2.frequency.exponentialRampToValueAtTime(150, audioContext.currentTime + 0.4);
            
            gain2.gain.setValueAtTime(0, audioContext.currentTime);
            gain2.gain.linearRampToValueAtTime(0.15, audioContext.currentTime + 0.05);
            gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            osc2.connect(gain2);
            gain2.connect(audioContext.destination);
            
            osc2.start(audioContext.currentTime);
            osc2.stop(audioContext.currentTime + 0.5);
        }
        
        /**
         * Générer un son d'arrivée (atterrissage réussi)
         * Son descendant avec effet de succès
         */
        function playArrivalSound() {
            // Son principal d'atterrissage
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            const filter = audioContext.createBiquadFilter();
            
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(2000, audioContext.currentTime);
            filter.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.3);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.4);
            
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.25, audioContext.currentTime + 0.05);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
            
            // Son de "succès" (ding)
            setTimeout(() => {
                const successOsc = audioContext.createOscillator();
                const successGain = audioContext.createGain();
                
                successOsc.type = 'sine';
                successOsc.frequency.setValueAtTime(1200, audioContext.currentTime);
                
                successGain.gain.setValueAtTime(0, audioContext.currentTime);
                successGain.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + 0.02);
                successGain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                
                successOsc.connect(successGain);
                successGain.connect(audioContext.destination);
                
                successOsc.start(audioContext.currentTime);
                successOsc.stop(audioContext.currentTime + 0.3);
            }, 200);
            
            // Deuxième note de succès (harmonie)
            setTimeout(() => {
                const harmonyOsc = audioContext.createOscillator();
                const harmonyGain = audioContext.createGain();
                
                harmonyOsc.type = 'sine';
                harmonyOsc.frequency.setValueAtTime(1600, audioContext.currentTime);
                
                harmonyGain.gain.setValueAtTime(0, audioContext.currentTime);
                harmonyGain.gain.linearRampToValueAtTime(0.15, audioContext.currentTime + 0.02);
                harmonyGain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
                
                harmonyOsc.connect(harmonyGain);
                harmonyGain.connect(audioContext.destination);
                
                harmonyOsc.start(audioContext.currentTime);
                harmonyOsc.stop(audioContext.currentTime + 0.4);
            }, 300);
        }
        
        /**
         * Afficher/masquer le bouton selon le scroll
         */
        function toggleBackToTopButton() {
            if (window.pageYOffset > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
        
        /**
         * Smooth scroll vers le haut avec effet ascenseur
         */
        function scrollToTop() {
            if (isScrolling) return;
            
            isScrolling = true;
            
            // Jouer le son de lancement
            playLaunchSound();
            
            // Ajouter la classe d'animation de lancement
            backToTopBtn.classList.add('launching');
            
            // Calculer la durée basée sur la distance
            const scrollDuration = Math.min(1500, Math.max(800, window.pageYOffset / 3));
            const startPosition = window.pageYOffset;
            const startTime = performance.now();
            
            /**
             * Fonction d'easing pour un effet d'ascenseur
             * Accélération au début, vitesse constante, décélération à la fin
             */
            function easeInOutCubic(t) {
                return t < 0.5 
                    ? 4 * t * t * t 
                    : 1 - Math.pow(-2 * t + 2, 3) / 2;
            }
            
            /**
             * Animation du scroll
             */
            function animateScroll(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / scrollDuration, 1);
                const ease = easeInOutCubic(progress);
                
                window.scrollTo(0, startPosition * (1 - ease));
                
                if (progress < 1) {
                    requestAnimationFrame(animateScroll);
                } else {
                    // Arrivé en haut
                    backToTopBtn.classList.remove('launching');
                    isScrolling = false;
                    
                    // Jouer le son d'arrivée
                    playArrivalSound();
                    
                    // Effet de succès visuel
                    setTimeout(() => {
                        backToTopBtn.style.animation = 'none';
                        setTimeout(() => {
                            backToTopBtn.style.animation = '';
                        }, 10);
                    }, 100);
                }
            }
            
            requestAnimationFrame(animateScroll);
        }
        
        /**
         * Event listeners
         */
        
        // Afficher/masquer selon le scroll
        window.addEventListener('scroll', () => {
            toggleBackToTopButton();
        }, { passive: true });
        
        // Clic sur le bouton
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            scrollToTop();
        });
        
        // Initialiser l'état du bouton
        toggleBackToTopButton();
        
        // Initialiser le contexte audio au premier clic utilisateur (requis par les navigateurs)
        document.addEventListener('click', () => {
            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }
        }, { once: true });
        
        console.log('🚀 Bouton retour haut de page initialisé avec succès!');