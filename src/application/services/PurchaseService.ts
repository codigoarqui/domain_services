import { UserRepository } from "../../domain/repositories/UserRepository";
import { ProductRepository } from "../../domain/repositories/ProductRepository";
import { PurchaseValidationService } from "../../domain/services/PurchaseValidationService";

export class PurchaseService {
  private userRepo: UserRepository;
  private productRepo: ProductRepository;
  private domainService: PurchaseValidationService

  constructor(userRepo: UserRepository, productRepo: ProductRepository, domainService: PurchaseValidationService) {
    this.userRepo = userRepo;
    this.productRepo = productRepo;
    this.domainService = domainService
  }

  async execute(userId: string, productId: string) {
    const user = await this.userRepo.findById(userId);
    const product = await this.productRepo.findById(productId);

    if (user === null) {
      throw new Error("El usuario no existe");
    }

    if (product === null) {
      throw new Error("El producto no existe");
    }

    const precioFinal = this.domainService.calculateFinalPrice(user, product)

    user.retirarCredito(precioFinal)

    product.descontarStock(1)

    await this.userRepo.save(user);
    await this.productRepo.save(product);
  }
}