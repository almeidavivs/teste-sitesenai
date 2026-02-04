const {Builder, By, Key, until} = require('selenium-webdriver');

async function iniciarTestes(){
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        console.log("Iniciando testes automatizados...");
        await driver.get('https://online.sp.senai.br/');
        await driver.manage().window().maximize();
        try {
            await driver.sleep(3000);
            let botaoCookie = await driver.wait(until.
                elementLocated(By.css('.dp-bar-button, #btn-aceite-cookies')), 5000)
                await botaoCookie.click();
                console.log("--> Sucesso: Banner de cookie fechado!");
                await driver.sleep(3000);
            }
            catch (erro) {
                console.log("--> Aviso: O banner de cookies não apareceu. Segue o jogo.");
            }
            
                console.log("\\n=== Iniciando Teste 02: Menu Unidades node teste.js===");
                let faleConosco = await driver.wait(until.elementLocated(By.linkText('Fale Conosco')), 5000);
                faleConosco.click();
                await driver.sleep(2000);
                console.log("--> Sucesso: Página Fale Conosco acessada.");
                await driver.navigate().back();
                console.log("\n=== Iniciando Teste 03: Busca de Cursos e Filtro de cursos Gratuitos ===");
            let campoBusca = await driver.wait(until.elementLocated
                (By.id('pesquisa')), 5000);
                await driver.executeScript("arguments[0].scrollIntoView(true);", campoBusca);
                await driver.sleep(1000);
                await campoBusca.sendKeys('Excel', Key.RETURN);
                await driver.wait(until.urlContains('pesquisa'), 5000);
                console.log("--> Sucesso: Pesquisa realizada e página de resultados de busca carregada.");
                let filtroGratuidade = await driver.wait(until.
                elementLocated(By.id('filtroGratuito')), 5000);
                await filtroGratuidade.click();
                console.log("--> Sucesso: O click funcionou!");
                await driver.get('https://online.sp.senai.br/');
                let urlAtual = await driver.getCurrentUrl();
                if(urlAtual.includes('online.sp.senai.br'))
                    {
                    console.log("-->Atenção: Continuamos no Portal Online."); 
                    } else {
                        console.log("--> Sucesso: Redirecionando para a Home do SENAI SP")
                            }
        } catch (erro) {
            console.error("!!! OCORREU UM ERRO NO TESTE !!!")
            console.error("Motivo do erro: ", erro);
        } finally {
            console.log("\n Testes concluídos. Finalizando o navegador.");
            await driver.sleep(3000);
            await driver.quit();
        }
}
iniciarTestes();