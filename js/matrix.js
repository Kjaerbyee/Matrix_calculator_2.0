/**
 * Проверка возможности сложения
 */
function canAdd(A, B) {

    return (
        A.length === B.length &&
        A[0].length === B[0].length
    );

}

/**
 * Проверка возможности умножения
 */
function canMultiply(A, B) {

    return (
        A[0].length === B.length
    );

}

/**
 * Умножение матрицы на число
 */
function multiplyByNumber(matrix, scalar) {

    return math.multiply(
        matrix,
        scalar
    );

}

/**
 * Сложение матриц
 */
function addMatrices(A, B) {

    return math.add(
        A,
        B
    );

}

/**
 * Умножение матриц
 */
function multiplyMatrices(A, B) {

    return math.multiply(
        A,
        B
    );

}

/**
 * Транспонирование
 */
function transpose(matrix) {

    return math.transpose(
        matrix
    );

}

/**
 * Определитель
 */
function determinant(matrix) {

    if (
        matrix.length !==
        matrix[0].length
    ) {

        throw new Error(
            "Матрица должна быть квадратной"
        );

    }

    return math.det(matrix);

}

/**
 * След матрицы
 */
function traceMatrix(matrix) {

    if (
        matrix.length !==
        matrix[0].length
    ) {

        throw new Error(
            "Матрица должна быть квадратной"
        );

    }

    return math.trace(matrix);

}

/**
 * Обратная матрица
 */
function inverseMatrix(matrix) {

    if (
        matrix.length !==
        matrix[0].length
    ) {

        throw new Error(
            "Матрица должна быть квадратной"
        );

    }

    const det =
        math.det(matrix);

    if (
        Math.abs(det) < 1e-10
    ) {

        throw new Error(
            "Матрица вырожденная"
        );

    }

    return math.inv(matrix);

}

/**
 * Симметричность
 */
function isSymmetric(matrix) {

    if (
        matrix.length !==
        matrix[0].length
    ) {

        return false;

    }

    const transposed =
        math.transpose(matrix);

    const eps = 1e-10;

    for (
        let i = 0;
        i < matrix.length;
        i++
    ) {

        for (
            let j = 0;
            j < matrix.length;
            j++
        ) {

            if (
                Math.abs(
                    matrix[i][j] -
                    transposed[i][j]
                ) > eps
            ) {

                return false;

            }

        }

    }

    return true;

}

/**
 * Ортогональность
 */
function isOrthogonal(matrix) {

    if (
        matrix.length !==
        matrix[0].length
    ) {

        return false;

    }

    const AT =
        math.transpose(matrix);

    const product =
        math.multiply(
            AT,
            matrix
        );

    const I =
        math.identity(
            matrix.length
        ).toArray();

    const eps = 1e-8;

    for (
        let i = 0;
        i < I.length;
        i++
    ) {

        for (
            let j = 0;
            j < I.length;
            j++
        ) {

            if (
                Math.abs(
                    product[i][j] -
                    I[i][j]
                ) > eps
            ) {

                return false;

            }

        }

    }

    return true;

}

/**
 * Ранг матрицы
 */
function rank(matrix) {

    const A =
        matrix.map(
            row => [...row]
        );

    const rows =
        A.length;

    const cols =
        A[0].length;

    let rank = 0;
    let row = 0;

    for (
        let col = 0;
        col < cols &&
        row < rows;
        col++
    ) {

        let pivot = row;

        for (
            let i = row + 1;
            i < rows;
            i++
        ) {

            if (
                Math.abs(A[i][col]) >
                Math.abs(A[pivot][col])
            ) {

                pivot = i;

            }

        }

        if (
            Math.abs(
                A[pivot][col]
            ) < 1e-10
        ) {

            continue;

        }

        [
            A[row],
            A[pivot]
        ] =
        [
            A[pivot],
            A[row]
        ];

        for (
            let i = row + 1;
            i < rows;
            i++
        ) {

            const factor =
                A[i][col] /
                A[row][col];

            for (
                let j = col;
                j < cols;
                j++
            ) {

                A[i][j] -=
                    factor *
                    A[row][j];

            }

        }

        rank++;
        row++;

    }

    return rank;

}

/**
 * Положительная определенность
 */
function isPositiveDefinite(matrix) {

    try {

        if (
            matrix.length !==
            matrix[0].length
        ) {

            return false;

        }

        const eig =
            numeric.eig(matrix);

        const values =
            eig.lambda.x;

        return values.every(
            value => value > 0
        );

    }
    catch {

        return false;

    }

}

/**
 * Спектральный анализ
 */
function spectralAnalysis(matrix) {

    if (
        matrix.length !==
        matrix[0].length
    ) {

        throw new Error(
            "Матрица должна быть квадратной"
        );

    }

    const eig =
        numeric.eig(matrix);

    return {

        eigenvalues:
            eig.lambda.x,

        eigenvectors:
            eig.E.x

    };

}

/**
 * Проверка квадратности
 */
function isSquare(matrix) {

    return (
        matrix.length ===
        matrix[0].length
    );

}