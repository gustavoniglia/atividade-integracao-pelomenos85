const bibliotecaService = require("./biblioteca.service");



test("Verificação obrigatorio do nome do livro",function(){
    const resultado = bibliotecaService.criarLivro("Blindsight","",2010,"Ação e Terror")
    expect(resultado).toBe("Error: Ano de Publicação é obrigatorio")
});


test("Verificação obrigatorio do nome do Autor livro",function(){
    const resultado = bibliotecaService.criarLivro("","Peter Watts",2010,"Ação e Terror")
    expect(resultado).toBe("Error: Ano de Publicação é obrigatorio")
});

test("Verificação obrigatorio do ano da publicação do livro",function(){
    const resultado = bibliotecaService.criarLivro("Blindsight","Peter Watts","","Ação e Terror")
    expect(resultado).toBe("Error: Ano de Publicação é obrigatorio")
});

test("Buscar o livro e o Titulo",function(){
 bibliotecaService.criarLivro('Blindsight','Peter Watts',2006, 'Terror e Ficção')
    expect(resultado).toHaveProperty('id')
    expect(resultado.nome).toBe('Blindsight')
    expect(resultado.autor).toBe('Peter Watts')
    expect(resultado.ano_publicacao).toBe(2006)
    expect(resultado.categoria).toBe('Terror e Ficção')
});

test("Verificar se a busca por nome está retornando com sucesso",function(){
    bibliotecaService.criarLivro("Harry Potter", "J. K. Rowling", 1997, "Fantasia");
    const resultado = bibliotecaService.buscarLivroPorNome("Harry Potter");
    expect(resultado).toBeDefined();
    expect(resultado.nome).toBe("Harry Potter");
})
    test("Verificação obrigatória do título do livro na busca por nome", function() {
    const resultado = bibliotecaService.buscarLivroPorNome("");
    expect(resultado).toBe("Erro: Título é obrigatório para busca");
});

test("Verificar se a busca por categoria está retornando com sucesso", function() {
    bibliotecaService.criarLivro("Senhor dos Anéis", "Tolkien", 1954, "Fantasia");
    const resultado = bibliotecaService.buscarLivroPorCategoria("Fantasia");
    expect(resultado).toBeDefined();
    expect(resultado.categoria).toBe("Fantasia");
});

test("Verificação obrigatória da categoria na busca por categoria", function() {
    const resultado = bibliotecaService.buscarLivroPorCategoria("");
    expect(resultado).toBe("Erro: Categoria é obrigatória para busca");
});

test("Verificar se está retornando todos os livros criados com sucesso", function() {
    bibliotecaService.criarLivro("Livro 1", "Autor 1", 2001, "História");
    bibliotecaService.criarLivro("Livro 2", "Autor 2", 2002, "Romance");
    const resultado = bibliotecaService.listarLivros();
    expect(resultado.length).toBeGreaterThanOrEqual(2);
});