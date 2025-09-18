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
    LastName: string;
    CellPhone: string;
    Gender: number,
    GenderName?: string
    IsActive: boolean;
    FullName?: string;
    LastBillingStatus: number;
    LastBillingStatusName?: string;
}

export interface ClientDetailResponseDto extends ClientResponseDto {
    Billing: BillingResponseDto[];
    Payment: PaymentResponseDto[];
    Subscription: SubscriptionResponseDto[];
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
    ClientFullName: string;
    ServiceId: number;
    ServiceName: string;
    MonthInArrow: number,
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

export interface BillingResponseDto {
    Id: number;
    Code: string;
    SubscriptionId: number;
    Amount: number;
    OutstandingBalance: number;
    Total: number;
    BillingDate: Date;
    DueDate: Date;
    Status: number;
    StatusName?: string;
    ClientName: string;
}

export interface BillingDetailResponseDto extends BillingResponseDto {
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
    LastName: string;
    CellPhone: string;
    Gender: number;
}

export interface PaymentCreateRequestDto {
    BillingId: number;
    ClientId: number;
    Amount: number;
}

export interface PlatformCreateRequestDto extends BaseCatalogCreateRequestDto { }

export interface ServiceCreateRequestDto extends BaseCatalogCreateRequestDto {
    TVCount: number;
    MonthlyPrice: number;
    PlatformId: number;
}

export interface SubscriptionCreateRequestDto {
    ClientId: number;
    ServiceId: number;
}

// interfaces update DTOs for the application
// these interfaces define the structure of the data sent to the API endpoints for updating existing records.

export interface BaseCatalogUpdateRequestDto {
    Name: string;
    Description: string;
}

// QueryFilters

export interface PaginationControlRequestFilter {
    PageSize?: number;
    PageNumber?: number;
}

export interface BillingQueryFilter extends PaginationControlRequestFilter {
    BillinMonthCurrently: boolean;
    ClientName: string,
    Code: string,
    BillingDate: Date | null,
    DueDate: Date,
    StatusName: string,
}

export interface PlatformQueryFilter extends PaginationControlRequestFilter {
    Id?: number,
    Name: string,
    Description: string,
    IsDeleted?: boolean
}

export interface ServiceQueryFilter extends PaginationControlRequestFilter {
    Id?: number,
    Name: string,
    Description: string,
    PlatformId?: number,
    IsDeleted?: boolean
    TVCount?: number;
    MonthlyPrice?: number;
}

export interface ClientQueryFilter extends PaginationControlRequestFilter {
    Id?: number,
    FirstName: string,
    LastName: string,
    CellPhone: string
    Gender?: number,
    IsDeleted?: boolean
    LastBillingStatus?: number;
}
