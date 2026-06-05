/**
 * Создание сетки матрицы
 */
function createMatrixGrid(
    containerId,
    rows,
    cols
) {

    const container =
        document.getElementById(
            containerId
        );

    container.innerHTML = "";

    const grid =
        document.createElement("div");

    grid.className =
        "matrix-grid";

    grid.style.gridTemplateColumns =
        `repeat(${cols}, 65px)`;

    for (
        let i = 0;
        i < rows;
        i++
    ) {

        for (
            let j = 0;
            j < cols;
            j++
        ) {

            const input =
                document.createElement(
                    "input"
                );

            input.type =
                "number";

            input.step =
                "0.01";

            input.value =
                "0";

            grid.appendChild(
                input
            );

        }

    }

    container.appendChild(
        grid
    );

}

/**
 * Получение матрицы из DOM
 */
function getMatrixData(
    containerId,
    rows,
    cols
) {

    const inputs =
        document.querySelectorAll(
            `#${containerId} input`
        );

    const matrix = [];

    let index = 0;

    for (
        let i = 0;
        i < rows;
        i++
    ) {

        const row = [];

        for (
            let j = 0;
            j < cols;
            j++
        ) {

            row.push(
                parseFloat(
                    inputs[index].value
                ) || 0
            );

            index++;

        }

        matrix.push(row);

    }

    return matrix;

}

/**
 * Отображение матрицы
 */
function renderResult(
    matrix
) {

    const container =
        document.getElementById(
            "resultContainer"
        );

    container.innerHTML = "";

    if (
        !matrix ||
        !matrix.length
    ) {

        return;

    }

    const grid =
        document.createElement(
            "div"
        );

    grid.className =
        "result-grid";

    grid.style.gridTemplateColumns =
        `repeat(${matrix[0].length}, 90px)`;

    matrix.forEach(row => {

        row.forEach(value => {

            const cell =
                document.createElement(
                    "div"
                );

            cell.className =
                "result-cell";

            cell.textContent =
                Number(
                    value.toFixed(4)
                );

            grid.appendChild(
                cell
            );

        });

    });

    container.appendChild(
        grid
    );

}

/**
 * Текстовый вывод
 */
function renderTextResult(
    text
) {

    const container =
        document.getElementById(
            "resultContainer"
        );

    container.innerHTML = `

        <div class="text-result">

            ${text}

        </div>

    `;

}

/**
 * Спектральный анализ
 */
function renderSpectralResult(
    spectral
) {

    const container =
        document.getElementById(
            "resultContainer"
        );

    let html = `

        <div class="text-result">

            <h3>
                Собственные значения
            </h3>

    `;

    spectral.eigenvalues.forEach(
        (
            value,
            index
        ) => {

            html += `

                λ${index + 1}
                =
                ${Number(
                    value.toFixed(6)
                )}

                <br>

            `;

        }
    );

    html += `

        <br>

        <h3>
            Собственные векторы
        </h3>

    `;

    const vectors =
        spectral.eigenvectors;

    for (
        let col = 0;
        col < vectors[0].length;
        col++
    ) {

        html += `
            v${col + 1}
            =
            (
        `;

        for (
            let row = 0;
            row < vectors.length;
            row++
        ) {

            html +=
                Number(
                    vectors[row][col]
                    .toFixed(6)
                );

            if (
                row <
                vectors.length - 1
            ) {

                html += ", ";

            }

        }

        html += `)

        <br><br>
        `;

    }

    html += `
        </div>
    `;

    container.innerHTML =
        html;

}

/**
 * Ошибка
 */
function showError(
    message
) {

    document
        .getElementById(
            "errorMessage"
        )
        .textContent =
        message;

}

/**
 * Очистка ошибки
 */
function clearError() {

    showError("");

}

/**
 * Случайное заполнение
 */
function fillRandomValues() {

    const inputs =
        document.querySelectorAll(
            ".matrix-grid input"
        );

    inputs.forEach(
        input => {

            input.value =
                Math.floor(
                    Math.random() * 21
                ) - 10;

        }
    );

}

/**
 * Очистка матриц
 */
function clearMatrices() {

    const inputs =
        document.querySelectorAll(
            ".matrix-grid input"
        );

    inputs.forEach(
        input => {

            input.value = 0;

        }
    );

    document
        .getElementById(
            "resultContainer"
        )
        .innerHTML = "";

    clearError();

}

/**
 * Полная очистка результата
 */
function clearResult() {

    document
        .getElementById(
            "resultContainer"
        )
        .innerHTML = "";

}