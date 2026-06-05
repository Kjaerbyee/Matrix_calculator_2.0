let rowsA = 0;
let colsA = 0;

let rowsB = 0;
let colsB = 0;

/*
=================================
DOM
=================================
*/

const operationSelect =
    document.getElementById(
        "operation"
    );

const scalarInput =
    document.getElementById(
        "scalar"
    );

/*
=================================
EVENTS
=================================
*/

document
    .getElementById(
        "createMatricesBtn"
    )
    .addEventListener(
        "click",
        createMatrices
    );

document
    .getElementById(
        "calculateBtn"
    )
    .addEventListener(
        "click",
        calculate
    );

document
    .getElementById(
        "randomBtn"
    )
    .addEventListener(
        "click",
        fillRandomValues
    );

document
    .getElementById(
        "clearBtn"
    )
    .addEventListener(
        "click",
        clearMatrices
    );

operationSelect
    .addEventListener(
        "change",
        toggleScalarInput
    );

toggleScalarInput();

/*
=================================
UI
=================================
*/

function toggleScalarInput() {

    if (
        operationSelect.value ===
        "multiplyNumber"
    ) {

        scalarInput.style.display =
            "block";

    } else {

        scalarInput.style.display =
            "none";

    }

}

/*
=================================
CREATE MATRICES
=================================
*/

function createMatrices() {

    rowsA =
        parseInt(
            document.getElementById(
                "rowsA"
            ).value
        );

    colsA =
        parseInt(
            document.getElementById(
                "colsA"
            ).value
        );

    rowsB =
        parseInt(
            document.getElementById(
                "rowsB"
            ).value
        );

    colsB =
        parseInt(
            document.getElementById(
                "colsB"
            ).value
        );

    if (
        !rowsA ||
        !colsA ||
        !rowsB ||
        !colsB
    ) {

        showError(
            "Введите размеры матриц"
        );

        return;

    }

    clearError();

    createMatrixGrid(
        "matrixA",
        rowsA,
        colsA
    );

    createMatrixGrid(
        "matrixB",
        rowsB,
        colsB
    );

    clearResult();

}

/*
=================================
MAIN CALCULATE
=================================
*/

function calculate() {

    try {

        clearError();

        const A =
            getMatrixData(
                "matrixA",
                rowsA,
                colsA
            );

        const B =
            getMatrixData(
                "matrixB",
                rowsB,
                colsB
            );

        const operation =
            operationSelect.value;

        let result;

        switch (
            operation
        ) {

            /*
            =========================
            BASIC
            =========================
            */

            case "multiplyNumber":

                const scalar =
                    parseFloat(
                        scalarInput.value
                    );

                if (
                    isNaN(scalar)
                ) {

                    showError(
                        "Введите число"
                    );

                    return;

                }

                result =
                    multiplyByNumber(
                        A,
                        scalar
                    );

                renderResult(
                    result
                );

                break;

            case "add":

                if (
                    !canAdd(
                        A,
                        B
                    )
                ) {

                    showError(
                        "Размеры матриц должны совпадать"
                    );

                    return;

                }

                result =
                    addMatrices(
                        A,
                        B
                    );

                renderResult(
                    result
                );

                break;

            case "multiply":

                if (
                    !canMultiply(
                        A,
                        B
                    )
                ) {

                    showError(
                        "Количество столбцов A должно совпадать с количеством строк B"
                    );

                    return;

                }

                result =
                    multiplyMatrices(
                        A,
                        B
                    );

                renderResult(
                    result
                );

                break;

            case "transposeA":

                renderResult(
                    transpose(A)
                );

                break;

            case "transposeB":

                renderResult(
                    transpose(B)
                );

                break;

            /*
            =========================
            ADVANCED
            =========================
            */

            case "determinant":

                renderTextResult(
                    `
                    det(A)
                    =
                    ${determinant(A)}
                    `
                );

                break;

            case "rank":

                renderTextResult(
                    `
                    rank(A)
                    =
                    ${rank(A)}
                    `
                );

                break;

            case "inverse":

                renderResult(
                    inverseMatrix(A)
                );

                break;

            case "trace":

                renderTextResult(
                    `
                    tr(A)
                    =
                    ${traceMatrix(A)}
                    `
                );

                break;

            case "symmetric":

                renderTextResult(
                    isSymmetric(A)
                        ? "Матрица симметрична"
                        : "Матрица не симметрична"
                );

                break;

            case "orthogonal":

                renderTextResult(
                    isOrthogonal(A)
                        ? "Матрица ортогональна"
                        : "Матрица не ортогональна"
                );

                break;

            case "positiveDefinite":

                renderTextResult(
                    isPositiveDefinite(A)
                        ? "Матрица положительно определена"
                        : "Матрица не является положительно определённой"
                );

                break;

            case "spectral":

                const spectral =
                    spectralAnalysis(
                        A
                    );

                renderSpectralResult(
                    spectral
                );

                break;

            default:

                showError(
                    "Неизвестная операция"
                );

        }

    }
    catch (
        error
    ) {

        showError(
            error.message
        );

    }

}