import playerSpecial from '../src/index.js'

test('special', () => {
    const player = {
        name: 'pr0g4mer',
        type: 'knight',
        health: 70,
        level: 99,
        attack: 50,
        defence: 20,
        special: [
            {
                id: 1,
                name: 'Удар мечом',
                icon: '⚔️',
                description: 'Стандартная атака рыцаря'
            },
            {
                id: 2,
                name: 'Пинок!',
                icon: '🦵',
                description: 'Деморализация врага'
            },
            {
                id: 3,
                name: 'Оглушение щитом',
                icon: '🛡️'
            }
        ]
    }


    const result = playerSpecial(player);
    expect(result).toEqual(
        [
            {
                id: 1,
                name: 'Удар мечом',
                icon: '⚔️',
                description: 'Стандартная атака рыцаря'
            },
            {
                id: 2,
                name: 'Пинок!',
                icon: '🦵',
                description: 'Деморализация врага'
            },
            {
                id: 3,
                name: 'Оглушение щитом',
                icon: '🛡️',
                description: 'Описание недоступно'
            }]
    )
});
