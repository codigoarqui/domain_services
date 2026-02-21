import { PurchaseService } from "./application/services/PurchaseService";
import { PurchaseValidationService } from "./domain/services/PurchaseValidationService";
import { ExchangeRateApi } from "./infrastructure/External/ExchangeRateApi";
import { InMemoryProductRepository } from "./infrastructure/repositories/InMemoryProductRepository";
import { InMemoryUserRepository } from "./infrastructure/repositories/InMemoryUserRepository";

async function main() {
  const userRepo = new InMemoryUserRepository();
  const productRepo = new InMemoryProductRepository();
  
  const exchangeRateApi = new ExchangeRateApi()
  const domainService = new PurchaseValidationService(exchangeRateApi)
  
  const service = new PurchaseService(userRepo, productRepo, domainService);

  console.log("--- INICIANDO PROCESO DE COMPRA ---");
  
  try {
    await service.execute("1", "101");
    console.log("--- COMPRA FINALIZADA ---");
  } catch (error: any) {
    console.log("ERROR: " + error.message);
  }
}

main();