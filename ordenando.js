// troca os valores de duas posições de um vetor
const swap = (vetor, pos1, pos2) => {
    const aux = vetor[pos1];
    vetor[pos1] = vetor[pos2];
    vetor[pos2] = aux;
};

// embaralha os elementos de um vetor
const shuffle = (vetor, qtdTrocas) => {
    for (let i = 0; i < qtdTrocas; i++) {
        const pos1 = Math.floor(Math.random() * vetor.length);
        const pos2 = Math.floor(Math.random() * vetor.length);
        swap(vetor, pos1, pos2);
    }
};

// ordena um vetor de inteiros com o algoritmo Bubble Sort
const bubble_sort = (vetor) => {
    const n = vetor.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (vetor[j] > vetor[j + 1]) {
                swap(vetor, j, j + 1);
            }
        }
    }
};

// ordena um vetor de inteiros utilizando o algoritmo Selection Sort
const selection_sort = (vetor) => {
    const n = vetor.length;
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            if (vetor[j] < vetor[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx !== i) {
            swap(vetor, i, minIdx);
        }
    }
};

// função de apoio a quick_sort para particionar o vetor
const particionamento = (vetor, inicio, fim, pivot) => {
    let i = inicio - 1;
    for (let j = inicio; j < fim; j++) {
        if (vetor[j] <= pivot) {
            i++;
            swap(vetor, i, j);
        }
    }
    swap(vetor, i + 1, fim);
    return i + 1;
};

// ordena um vetor de inteiros com o algoritmo Quick Sort, recursivo
const quick_sort = (vetor, inicio = 0, fim = vetor.length - 1) => {
    if (inicio < fim) {
        const pivot = vetor[fim];
        const indexPivot = particionamento(vetor, inicio, fim, pivot);
        quick_sort(vetor, inicio, indexPivot - 1);
        quick_sort(vetor, indexPivot + 1, fim);
    }
};