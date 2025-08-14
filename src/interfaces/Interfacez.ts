// Interfaces Response DTOs for the application
// These interfaces define the structure of the data returned by the API endpoints.

export interface BaseCatalogResponseDto {
    Id: number;
    Name: string;
    Description: string;
    Status: string;
    IsActive: boolean;
}

export interface CustomerResponseDto {
    Id: number;
    FirstName: string;
    MiddleName: string;
    LastName: string;
    PhoneNumber: string;
    Phone?: string,
    Gender: number,
    GenderName?: string,
    BirthDate: Date;
    IsActive: boolean;
}

export interface PlatformresponseDto extends BaseCatalogResponseDto { }

export interface ServiceResponseDto extends BaseCatalogResponseDto {
    TVCount: number;
    MonthlyPrice: number;
    PlatformId: number;
    PlatformName?: string;
}

export interface SubscriptionResponseDto {
    Id: number;
    Code: string;
    CustomerId: number;
    CustomerFullName?: string;
    ServiceId: number;
    ServiceName?: string;
    StartDate: Date;
    EndDate: Date;
    IsActive: boolean;
}

export interface PaymentResponseDto {
    Id: number;
    BillingId: number;
    SubscriptionId: number;
    paymntDate: Date;
    Amount: number;
}

export interface BillingresponseDto {
    Id: number;
    code: string;
    subscriptionId: number;
    amount: number;
    outstandingbalance: number;
    total: number;
    billingDate: Date;
    duedate: Date;
    status: number;
    statusName?: string;
}

export interface BillingDetailResponseDto extends BillingresponseDto {
    customerresponseDto: CustomerResponseDto;
    paymentresponseDto: PaymentResponseDto[];
}

// interfaces create DTOs for the application
// these interfaces define the structure of the data sent to the API endpoints for creating new records.

export interface BaseCatalogCreateRequestDto {
    Name: string;
    Description: string;
    Status: string;
    IsActive: boolean;

}

export interface CustomerCreateRequestDto {
    FirstName: string;
    MiddleName?: string;
    LastName: string;
    PhoneNumber: string;
    Phone?: string;
    Gender: number;
    BirthDate: Date;
}

export interface PaymentCreateRequestDto {
    BillingId: number;
    SubscriptionId: number;
    Amount: number;
}

export interface PlatformCreateRequestDto extends BaseCatalogCreateRequestDto { }

export interface ServiceCreateRequestDto extends BaseCatalogCreateRequestDto {
    TVCount: number;
    MonthlyPrice: number;
    PlatformId: number;
}

export interface SubscripcionCreateREquestDto {
    CustomerId: number;
    ServiceId: number;
}