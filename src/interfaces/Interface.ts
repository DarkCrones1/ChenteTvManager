// Interfaces Response DTOs for the application
// These interfaces define the structure of the data returned by the API endpoints.

export interface APIResponse<T> {
    Data: T;
    Message: string;
    Meta: Meta;
}

export interface Data<T> {
    Data: T;
}

export interface Meta {
    TotalCount: number;
    PageSize: number;
    CurrentPage: number;
    TotalPages: number;
    HasNextPage: boolean;
    HasPreviousPage: boolean;
    NextPageUrl: string;
    PreviousPageUrl: string;
    NextPageNumber: number;
    PreviousPageNumber: number;
}

export interface BaseCatalogResponseDto {
    Id: number;
    Name: string;
    Description: string;
    Status: string;
    IsActive: boolean;
}

export interface ClientResponseDto {
    Id: number;
    FirstName: string;
    MiddleName: string;
    LastName: string;
    CellPhone: string;
    Phone?: string,
    Gender: number,
    GenderName?: string,
    BirthDate: Date;
    IsActive: boolean;
    FullName?: string;
    LastBillingStatus: number;
    LastBillingStatusName?: string;
}

export interface ClientDetailResponseDto extends ClientResponseDto {
    Billing: BillingresponseDto[];
    Subscription: SubscriptionResponseDto[];
    Payment: PaymentResponseDto[];
}

export interface PlatformResponseDto extends BaseCatalogResponseDto { }

export interface ServiceResponseDto extends BaseCatalogResponseDto {
    TVCount: number;
    MonthlyPrice: number;
    PlatformId: number;
    PlatformName?: string;
}

export interface ServiceDetailResponseDto extends ServiceResponseDto {
    Platform: PlatformResponseDto;
    Subscription: SubscriptionResponseDto[];
}

export interface SubscriptionResponseDto {
    Id: number;
    Code: string;
    ClientId: number;
    ClientFullName?: string;
    ServiceId: number;
    ServiceName?: string;
    StartDate: Date;
    EndDate: Date;
    IsCanceled: boolean;
}

export interface PaymentResponseDto {
    Id: number;
    Code: string;
    BillingId: number;
    BillingCode?: string;
    SubscriptionId: number;
    PaymentDate: Date;
    Amount: number;
}

export interface BillingresponseDto {
    Id: number;
    Code: string;
    SubscriptionId: number;
    Amount: number;
    Outstandingbalance: number;
    Total: number;
    BillingDate: Date;
    DueDate: Date;
    Status: number;
    StatusName?: string;
}

export interface BillingDetailResponseDto extends BillingresponseDto {
    Client: ClientResponseDto;
    payment: PaymentResponseDto[];
}

// interfaces create DTOs for the application
// these interfaces define the structure of the data sent to the API endpoints for creating new records.

export interface BaseCatalogCreateRequestDto {
    Name: string;
    Description: string;
}

export interface ClientCreateRequestDto {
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
    PlatformName?: string;
}

export interface SubscripcionCreateREquestDto {
    ClientId: number;
    ServiceId: number;
}