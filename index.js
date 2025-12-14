        var initialNames = ['Mummy', 'Daddy', 'Sylvia', 'Stepheany', 'Blessing', 'Glory', 'Praise', 'Grace', 'Peace', 'Riches'];
        var remainingNames = [];
        var drawnNames = [];
        var isDrawing = false;

        function copyArray(arr) {
            var newArr = [];
            for (var i = 0; i < arr.length; i++) {
                newArr.push(arr[i]);
            }
            return newArr;
        }

        function renderNames() {
            var grid = document.getElementById('namesGrid');
            grid.innerHTML = '';

            if (remainingNames.length === 0) {
                grid.innerHTML = '<div class="empty-message">All participants have been drawn!</div>';
                return;
            }

            for (var i = 0; i < remainingNames.length; i++) {
                var name = remainingNames[i];
                var card = document.createElement('div');
                card.className = 'name-card';
                card.textContent = name;
                grid.appendChild(card);
            }

            document.getElementById('counter').textContent = remainingNames.length;
        }

        function renderDrawnNames() {
            var drawnSection = document.getElementById('drawnSection');
            var drawnList = document.getElementById('drawnList');

            if (drawnNames.length === 0) {
                drawnSection.classList.add('hidden');
                return;
            }

            drawnSection.classList.remove('hidden');
            drawnList.innerHTML = '';

            for (var i = 0; i < drawnNames.length; i++) {
                var name = drawnNames[i];
                var badge = document.createElement('div');
                badge.className = 'drawn-badge';
                badge.textContent = name;
                drawnList.appendChild(badge);
            }
        }

        function drawName() {
            if (remainingNames.length === 0 || isDrawing) return;

            isDrawing = true;
            var drawBtn = document.getElementById('drawBtn');
            drawBtn.disabled = true;

            var winnerDisplay = document.getElementById('winnerDisplay');
            var winnerName = document.getElementById('winnerName');
            winnerDisplay.classList.remove('hidden');

            var spins = 0;
            var spinInterval = setInterval(function() {
                var randomIndex = Math.floor(Math.random() * remainingNames.length);
                winnerName.textContent = remainingNames[randomIndex];
                spins = spins + 1;

                if (spins > 20) {
                    clearInterval(spinInterval);
                    var finalIndex = Math.floor(Math.random() * remainingNames.length);
                    var selectedName = remainingNames[finalIndex];
                    winnerName.textContent = selectedName;

                    remainingNames.splice(finalIndex, 1);
                    drawnNames.push(selectedName);

                    renderNames();
                    renderDrawnNames();

                    isDrawing = false;
                    drawBtn.disabled = false;
                }
            }, 100);
        }

        function resetRaffle() {
            remainingNames = copyArray(initialNames);
            drawnNames = [];
            isDrawing = false;

            document.getElementById('winnerDisplay').classList.add('hidden');
            document.getElementById('drawBtn').disabled = false;

            renderNames();
            renderDrawnNames();
        }

        remainingNames = copyArray(initialNames);
        renderNames();