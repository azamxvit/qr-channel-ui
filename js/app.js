$(document).ready(function() {
    let channels = [...initialChannels];
    function renderTable(data) {
        const $tbody = $('#channelsList');
        $tbody.empty();

        if (data.length === 0) {
            $('#emptyState').removeClass('hidden');
            return;
        } else {
            $('#emptyState').addClass('hidden');
        }

        data.forEach(channel => {
            const row = `
                <tr data-id="${channel.id}">
                    <td class="channel-name">Канал ${channel.id}</td>
                    <td>${channel.funnel}</td>
                    <td>
                        ID: <br>
                        Профиль <br>
                        ${channel.profileId}
                    </td>
                    <td>${channel.status}</td>
                    <td class="text-right">
                        <div class="action-menu">
                            <button class="menu-trigger">⋮</button>
                            <div class="dropdown-content">
                                <div class="dropdown-item">Настройки</div>
                                <div class="dropdown-item danger delete-btn" data-id="${channel.id}">Удалить сессию</div>
                            </div>
                        </div>
                    </td>
                </tr>
            `;
            $tbody.append(row);
        });
    }


    $(document).on('click', '.menu-trigger', function(e) {
        e.stopPropagation();
        $('.dropdown-content').not($(this).next()).removeClass('active');
        $(this).next('.dropdown-content').toggleClass('active');
    });

    $(document).on('click', function() {
        $('.dropdown-content').removeClass('active');
    });

    $(document).on('click', '.delete-btn', function(e) {
        e.preventDefault();
        const idToDelete = $(this).data('id');
        
        if(confirm('Вы уверены, что хотите удалить канал ' + idToDelete + '?')) {
            channels = channels.filter(ch => ch.id !== idToDelete);
            renderTable(channels);
        }
    });


    const $modal = $('#modalOverlay');
    
    $('#btnAddChannel').on('click', function() {
        const newId = Math.floor(Math.random() * 900000) + 100000;
        $('#newChannelId').text(newId);
        $modal.removeClass('hidden');
    });

    $modal.on('click', function(e) {
        if ($(e.target).is('#modalOverlay') || $(e.target).hasClass('modal-close')) {
            $modal.addClass('hidden');
        }
    });

    $('.modal-close').on('click', function() {
    });

    $('#searchInput').on('input', function() {
        const val = $(this).val().toLowerCase();
        const filtered = channels.filter(ch => 
            ch.id.toString().includes(val) || 
            ch.profileId.includes(val)
        );
        renderTable(filtered);
    });

    renderTable(channels);
});