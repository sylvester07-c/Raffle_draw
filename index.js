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
                grid.innerHTML = '<div class="empty-message">All participants have been selected!</div>';
                return;
            }

            for (var i = 0; i < initialNames.length; i++) {
                var name = initialNames[i];
                var card = document.createElement('div');
                card.className = 'name-card';
                
                var isDrawn = false;
                for (var j = 0; j < drawnNames.length; j++) {
                    if (drawnNames[j] === name) {
                        isDrawn = true;
                        break;
                    }
                }
                
                if (isDrawn) {
                    card.classList.add('disabled');
                }
                
                card.textContent = name;
                card.onclick = (function(n) {
                    return function() {
                        selectName(n);
                    };
                })(name);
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

        function selectName(name) {
            var isAlreadyDrawn = false;
            for (var i = 0; i < drawnNames.length; i++) {
                if (drawnNames[i] === name) {
                    isAlreadyDrawn = true;
                    break;
                }
            }
            
            if (isAlreadyDrawn) return;

            var winnerDisplay = document.getElementById('winnerDisplay');
            var winnerName = document.getElementById('winnerName');
            winnerDisplay.classList.remove('hidden');
            winnerName.textContent = name;

            var nameIndex = -1;
            for (var i = 0; i < remainingNames.length; i++) {
                if (remainingNames[i] === name) {
                    nameIndex = i;
                    break;
                }
            }
            
            if (nameIndex !== -1) {
                remainingNames.splice(nameIndex, 1);
            }
            
            drawnNames.push(name);

            renderNames();
            renderDrawnNames();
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